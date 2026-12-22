"use client";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";
import { VEHICLE_OPTIONS } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { collectClientInfo } from "@/lib/tracker";

const CITY_NAMES = Array.from(new Set(CITIES.map((c) => c.short).concat(CITIES.flatMap((c) => c.routes.map((r) => r[0]))))).sort();

/**
 * The free-quote form. It appears on every page.
 * variant: "card" (default, full form) | "band" (wide, one row) | "plain"
 */
export default function QuoteForm({
  variant = "card",
  title = "Get a Free Quote",
  sub = "Tell us about your car and we’ll send you the best price.",
  defaultFrom = "",
  defaultTo = "",
  defaultVehicle = "",
  source = "website",
}) {
  const uid = useId();
  const [state, setState] = useState("idle"); // idle | sending | done
  const [err, setErr] = useState("");
  const [ref, setRef] = useState("");
  const tok = useRef({ value: "", at: 0 }); // invisible bot-protection token

  async function getToken() {
    try {
      const r = await fetch("/api/quote/token", { cache: "no-store" });
      const j = await r.json();
      tok.current = { value: j.token, at: Date.now() };
    } catch {
      /* retried on submit */
    }
  }
  useEffect(() => { getToken(); }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!/^[6-9]\d{9}$/.test(String(data.mobile).replace(/\D/g, "").slice(-10))) {
      setErr("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErr("Please check your email address.");
      return;
    }
    if (data.from && data.to && data.from.trim().toLowerCase() === data.to.trim().toLowerCase()) {
      setErr("The pickup and drop cities are the same. Please check.");
      return;
    }
    setErr("");
    setState("sending");
    try {
      if (!tok.current.value || Date.now() - tok.current.at > 6 * 3600 * 1000) await getToken();
      const wait = 3200 - (Date.now() - tok.current.at);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      const client = await collectClientInfo();
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, client, ft: tok.current.value }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setRef(json.ref);
      try { window.gtag?.("event", "generate_lead", { form_location: source, vehicle: data.vehicle, route: `${data.from} → ${data.to}` }); } catch {}
      setState("done");
    } catch (e2) {
      setErr(e2 instanceof TypeError ? "Couldn’t connect. Please check your internet and try again." : e2.message);
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className={`qf qf--${variant} qf--done`}>
        <Icon name="checkfill" size={56} className="qf-done-ico" />
        <h2 className="qf-h">Thanks, we’ve got your request.</h2>
        <p>
          Your reference number is <b>{ref}</b>. Someone from our team will call you on the number you gave us with a fixed
          price, a pickup slot and an expected delivery date.
        </p>
        <button className="btn btn--ghost" onClick={() => setState("idle")}>Get another quote</button>
      </div>
    );
  }

  return (
    <form className={`qf qf--${variant}`} onSubmit={onSubmit} noValidate>
      {variant !== "band" && (
        <div className="qf-head">
          <div className="qf-title">
            <span className="qf-title__ico"><Icon name="car" size={26} /></span>
            <h2 className="qf-h">{title}</h2>
          </div>
          {sub && <p className="qf-sub">{sub}</p>}
        </div>
      )}
      <div className="qf-grid">
        <label className="qf-field">
          <span>Car type</span>
          <select name="vehicle" defaultValue={defaultVehicle} required>
            <option value="" disabled>Select car type</option>
            {VEHICLE_OPTIONS.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="qf-field">
          <span>From city</span>
          <input name="from" list={`${uid}-c`} placeholder="Pickup city" defaultValue={defaultFrom} required autoComplete="off" />
        </label>
        <label className="qf-field">
          <span>To city</span>
          <input name="to" list={`${uid}-c`} placeholder="Drop city" defaultValue={defaultTo} required autoComplete="off" />
        </label>
        <label className="qf-field">
          <span>Mobile</span>
          <div className="qf-phone"><em>+91</em><input name="mobile" inputMode="numeric" maxLength={11} placeholder="10-digit number" required autoComplete="tel-national" /></div>
        </label>
        {variant === "card" && (
          <>
            <label className="qf-field">
              <span>Your name</span>
              <input name="name" placeholder="Optional" autoComplete="name" />
            </label>
            <label className="qf-field">
              <span>Email</span>
              <input name="email" type="email" placeholder="Optional" autoComplete="email" />
            </label>
            <label className="qf-field">
              <span>Car model</span>
              <input name="model" placeholder="e.g. Hyundai Creta (optional)" />
            </label>
            <label className="qf-field">
              <span>Moving date</span>
              <input name="date" type="date" />
            </label>
          </>
        )}
        {/* spam trap: real people never see or fill this */}
        <label className="qf-hp" aria-hidden="true">
          Leave this empty <input name="hp_extra_info" tabIndex={-1} autoComplete="new-password" />
        </label>
        <datalist id={`${uid}-c`}>{CITY_NAMES.map((c) => <option key={c} value={c} />)}</datalist>
        <button className="btn btn--primary qf-submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Get Free Quote"} <Icon name="arrow" size={18} />
        </button>
      </div>
      {err && <p className="qf-err" role="alert">{err}</p>}
      <p className="qf-fine">
        <Icon name="lock" size={14} /> No spam. With your request we receive your device type, approximate location and the pages you viewed here, to help with your quote.
      </p>
    </form>
  );
}
