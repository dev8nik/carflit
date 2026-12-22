"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { openQuote } from "./QuoteModal";
import { CITIES } from "@/lib/cities";
import { distanceKm, transitDays, estimate, inr } from "@/lib/routes";
import { CALC } from "@/lib/site";

const CARS = Object.keys(CALC.car);

/** Car transport cost + distance calculator, with a "drive it yourself" comparison. */
export default function Calculator({ compact = false, defaultFrom = "pune", defaultTo = "bengaluru" }) {
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [car, setCar] = useState("Sedan");
  const [carrier, setCarrier] = useState("open");
  const [mileage, setMileage] = useState(14);
  const [fuel, setFuel] = useState(105);
  const [toll, setToll] = useState(2);

  const A = CITIES.find((c) => c.slug === from);
  const B = CITIES.find((c) => c.slug === to);
  const same = from === to;
  const km = !same && A && B ? distanceKm(A.short, B.short) : 0;

  const res = useMemo(() => {
    if (!km) return null;
    const price = estimate(km, car, carrier);
    const days = transitDays(km);
    const driveDays = Math.max(1, Math.ceil(km / 550));
    const fuelCost = Math.round((km / Math.max(5, mileage)) * fuel);
    const tollCost = Math.round(km * toll);
    const stay = (driveDays - 1) * 2500;
    const food = driveDays * 800;
    const drive = fuelCost + tollCost + stay + food;
    return { price, days, driveDays, fuelCost, tollCost, stay, food, drive };
  }, [km, car, carrier, mileage, fuel, toll]);

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div className={`calc ${compact ? "calc--compact" : ""}`}>
      <div className="calc__form">
        <div className="calc__row">
          <label className="qf-field"><span>From city</span>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>{CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}</select>
          </label>
          <button type="button" className="calc__swap" onClick={swap} aria-label="Swap cities"><Icon name="route" size={20} /></button>
          <label className="qf-field"><span>To city</span>
            <select value={to} onChange={(e) => setTo(e.target.value)}>{CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}</select>
          </label>
        </div>
        <div className="calc__row calc__row--2">
          <label className="qf-field"><span>Car type</span>
            <select value={car} onChange={(e) => setCar(e.target.value)}>{CARS.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <fieldset className="calc__seg">
            <legend>Carrier</legend>
            {[["open", "Open"], ["enclosed", "Enclosed"]].map(([v, l]) => (
              <label key={v} className={carrier === v ? "on" : ""}><input type="radio" name="carrier" value={v} checked={carrier === v} onChange={() => setCarrier(v)} />{l}</label>
            ))}
          </fieldset>
        </div>
        {!compact && (
          <details className="calc__more">
            <summary>Driving comparison settings</summary>
            <div className="calc__row calc__row--3">
              <label className="qf-field"><span>Mileage (km/l)</span><input type="number" min="5" max="40" value={mileage} onChange={(e) => setMileage(+e.target.value || 14)} /></label>
              <label className="qf-field"><span>Fuel price (₹/l)</span><input type="number" min="50" max="200" value={fuel} onChange={(e) => setFuel(+e.target.value || 105)} /></label>
              <label className="qf-field"><span>Tolls (₹/km)</span><input type="number" min="0" max="10" step="0.1" value={toll} onChange={(e) => setToll(+e.target.value || 0)} /></label>
            </div>
          </details>
        )}
      </div>

      <div className="calc__out" aria-live="polite">
        {same && <p className="calc__msg">Pick two different cities.</p>}
        {res && (
          <>
            <div className="calc__kpis">
              <div><small>Road distance</small><b>{km.toLocaleString("en-IN")} km</b><em>approx.</em></div>
              <div><small>Transit time</small><b>{res.days.text} days</b><em>door to door</em></div>
              <div className="calc__price"><small>Estimated cost</small><b>{inr(res.price.lo)} – {inr(res.price.hi)}</b><em>incl. insurance & GST</em></div>
            </div>
            {!compact && (
              <div className="calc__vs">
                <h2 className="calc__h">Transport vs driving it yourself</h2>
                <div className="calc__bars">
                  <Bar label="CarFlit transport" value={Math.round((res.price.lo + res.price.hi) / 2)} max={Math.max(res.drive, res.price.hi)} tone="a" />
                  <Bar label="Driving yourself" value={res.drive} max={Math.max(res.drive, res.price.hi)} tone="b" />
                </div>
                <ul className="calc__break">
                  <li>Fuel ≈ {inr(res.fuelCost)}</li><li>Tolls ≈ {inr(res.tollCost)}</li>
                  <li>{res.driveDays - 1} night stay ≈ {inr(res.stay)}</li><li>Food ≈ {inr(res.food)}</li>
                  <li>+ {res.driveDays} day{res.driveDays > 1 ? "s" : ""} of driving and {km.toLocaleString("en-IN")} km on your car</li>
                </ul>
              </div>
            )}
            <div className="calc__cta">
              <button type="button" className="btn btn--primary" onClick={() => openQuote({ vehicle: car, from: A.short, to: B.short })}>Get exact price <Icon name="arrow" size={18} /></button>
              <Link href={`/car-transport/${from}-to-${to}`} className="btn btn--ghost">{A.short} → {B.short} route guide</Link>
            </div>
            <p className="calc__fine">Estimates are indicative. Your quote fixes the final price.</p>
          </>
        )}
      </div>
    </div>
  );
}

function Bar({ label, value, max, tone }) {
  return (
    <div className="cbar">
      <span>{label}</span>
      <span className="cbar__track"><span className={`cbar__fill cbar__fill--${tone}`} style={{ width: `${Math.max(8, (value / max) * 100)}%` }}><em>{inr(value)}</em></span></span>
    </div>
  );
}
