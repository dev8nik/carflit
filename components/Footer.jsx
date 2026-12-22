import Link from "next/link";
import { Logo } from "./Header";
import Icon from "./Icon";
import { CITIES } from "@/lib/cities";
import { SITE } from "@/lib/site";

const SOCIAL = [
  ["youtube", "YouTube"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
];

export default function Footer() {
  const socials = SOCIAL.filter(([k]) => SITE.social?.[k]);
  return (
    <footer className="ftr">
      <div className="wrap ftr__top">
        <div className="ftr__brand">
          <Logo light />
          <p className="ftr__tag">{SITE.tagline}</p>
        </div>
        <div>
          <p className="ftr__h">Quick Links</p>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/contact-us">Contact Us</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/car-shifting-guide">Car Shifting Guide</Link>
          <Link href="/car-transport-cost-calculator">Cost Calculator</Link>
        </div>
        <div>
          <p className="ftr__h">Our Services</p>
          <Link href="/car-transport">Car Transport</Link>
          <Link href="/services">Enclosed Carrier</Link>
          <Link href="/our-process">Doorstep Pickup</Link>
          <Link href="/pricing">Pricing Guide</Link>
          <Link href="/car-transport-routes">All Routes</Link>
          <Link href="/car-transport-odisha">Car Transport in Odisha</Link>
        </div>
        <div className="ftr__contact">
          <p className="ftr__h">Get in Touch</p>
          <Link href="/contact-us#office" className="ftr__addr"><Icon name="pin" size={18} /> <span>{SITE.address.line1}, {SITE.address.locality}, {SITE.address.city} – {SITE.address.postalCode}</span></Link>
          <Link href="/contact-us"><Icon name="form" size={18} /> Request a free quote</Link>
          <Link href="/cities"><Icon name="globe" size={18} /> Pan India Service</Link>
        </div>
        {socials.length > 0 && (
          <div>
            <p className="ftr__h">Follow Us</p>
            <div className="ftr__social">
              {socials.map(([k, label]) => (
                <a key={k} href={SITE.social[k]} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon name={k} size={26} /></a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="wrap ftr__cities">
        <span>Cities we serve:</span>
        {CITIES.map((c) => (
          <Link key={c.slug} href={`/cities/${c.slug}`}>{c.short}</Link>
        ))}
      </div>
      <div className="ftr__bottom">
        <div className="wrap ftr__bottom-in">
          <span>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</span>
          <span>Safe Journey… Happy Journey…</span>
        </div>
      </div>
    </footer>
  );
}
