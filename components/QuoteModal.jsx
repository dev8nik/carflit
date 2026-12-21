"use client";
import { useEffect, useState } from "react";
import QuoteForm from "./QuoteForm";
import Icon from "./Icon";

/** Opens the quote form in a dialog. Any button can open it with openQuote(). */
export function openQuote(detail = {}) {
  window.dispatchEvent(new CustomEvent("open-quote", { detail }));
}

export function QuoteButton({ children = "Get Free Quote", className = "btn btn--primary", vehicle, from, to }) {
  return (
    <button type="button" className={className} onClick={() => openQuote({ vehicle, from, to })}>
      {children} <Icon name="arrow" size={18} />
    </button>
  );
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState({});

  useEffect(() => {
    const on = (e) => { setPreset(e.detail || {}); setOpen(true); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("open-quote", on);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("open-quote", on); window.removeEventListener("keydown", esc); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <button className="float-quote" onClick={() => openQuote()} aria-label="Get a free quote">
        <span className="float-quote__pulse" />
        <Icon name="car" size={20} /> <span>Free Quote</span>
      </button>
      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Get a free quote" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal__box">
            <button className="modal__x" onClick={() => setOpen(false)} aria-label="Close"><Icon name="x" /></button>
            <QuoteForm key={JSON.stringify(preset)} defaultVehicle={preset.vehicle || ""} defaultFrom={preset.from || ""} defaultTo={preset.to || ""} source="popup" />
          </div>
        </div>
      )}
    </>
  );
}
