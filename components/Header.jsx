"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import Icon from "./Icon";
import { openQuote } from "./QuoteModal";

export function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label={`${SITE.name} home`}>
      <img src={light ? "/brand/carflit-logo-white.svg" : "/brand/carflit-logo.svg"} alt={SITE.name} width="200" height="48" className="logo__img" />
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Which desktop dropdown is open (by its href). Controlled entirely by state, so it always
  // closes after a click, on page change, when the mouse leaves, or with Escape.
  const [drop, setDrop] = useState(null);

  useEffect(() => {
    setOpen(false);
    setDrop(null);
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, [path]);
  const closeDrop = (e) => {
    e.currentTarget.blur();
    setDrop(null);
  };
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const isActive = (href) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`hdr ${scrolled ? "hdr--scrolled" : ""}`}>
      <div className="wrap hdr__in">
        <Logo />
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Main">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className={`nav__drop ${drop === item.href ? "is-open" : ""}`}
                onMouseEnter={() => setDrop(item.href)}
                onMouseLeave={() => setDrop(null)}
                onFocus={() => setDrop(item.href)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(null); }}
                onKeyDown={(e) => { if (e.key === "Escape") { setDrop(null); e.target.blur?.(); } }}
              >
                <Link href={item.href} onClick={closeDrop} aria-haspopup="true" aria-expanded={drop === item.href} className={`nav__a ${item.children.some((c) => isActive(c.href)) ? "is-active" : ""}`}>
                  {item.label} <Icon name="chevron" size={14} />
                </Link>
                <div className="nav__menu">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} onClick={closeDrop}>{c.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`nav__a ${isActive(item.href) ? "is-active" : ""}`}>
                {item.label}
              </Link>
            )
          )}
          <button className="btn btn--primary nav__mobile-cta" onClick={() => openQuote()}>Get Free Quote <Icon name="arrow" size={16} /></button>
        </nav>
        <button className="btn btn--primary hdr__cta" onClick={() => openQuote()}>
          Get Free Quote <Icon name="arrow" size={16} />
        </button>
        <button className="hdr__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
    </header>
  );
}
