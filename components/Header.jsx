"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import Icon from "./Icon";
import { LogoMark } from "./Art";
import { openQuote } from "./QuoteModal";

export function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label={`${SITE.name} home`}>
      <LogoMark light={light} className="logo__mark" />
      <span className="logo__text">
        <span className="logo__word">Cloud<br /><b>Movers</b></span>
        <span className="logo__tag">{SITE.tagline}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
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
              <div key={item.href} className="nav__drop">
                <Link href={item.href} className={`nav__a ${item.children.some((c) => isActive(c.href)) ? "is-active" : ""}`}>
                  {item.label} <Icon name="chevron" size={14} />
                </Link>
                <div className="nav__menu">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href}>{c.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`nav__a ${isActive(item.href) ? "is-active" : ""}`}>
                {item.label}
              </Link>
            )
          )}
          <a className="nav__mobile-call" href={SITE.phoneHref}><Icon name="phone" size={18} /> {SITE.phone}</a>
          <button className="btn btn--primary nav__mobile-cta" onClick={() => openQuote()}>Get Free Quote <Icon name="arrow" size={16} /></button>
        </nav>
        <a className="hdr__call" href={SITE.phoneHref}>
          <Icon name="phone" size={26} />
          <span><small>Call Us Anytime</small><b>{SITE.phone}</b></span>
        </a>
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
