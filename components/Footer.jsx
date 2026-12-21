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
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/contact-us">Contact Us</Link>
          <Link href="/faqs">FAQs</Link>
        </div>
        <div>
          <h4>Our Services</h4>
          <Link href="/car-transport">Car Transport</Link>
          <Link href="/services">Enclosed Carrier</Link>
          <Link href="/our-process">Doorstep Pickup</Link>
          <Link href="/pricing">Pricing Guide</Link>
        </div>
        <div className="ftr__contact">
          <h4>Contact Us</h4>
          <a href={SITE.phoneHref}><Icon name="phone" size={18} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Icon name="mail" size={18} /> {SITE.email}</a>
          <Link href="/cities"><Icon name="pin" size={18} /> Pan India Service</Link>
        </div>
        {socials.length > 0 && (
          <div>
            <h4>Follow Us</h4>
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
