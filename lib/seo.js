// Helpers for page metadata and structured data (JSON-LD).
import { SITE } from "./site";

const abs = (p = "") => (p.startsWith("http") ? p : SITE.url + (p.startsWith("/") ? p : "/" + p));

/** Standard page metadata: unique title + description, canonical URL and social preview. */
export function pageMeta({ title, description, path = "/", image = "/brand/carflit-og.png", noindex = false }) {
  const url = abs(path === "/" ? "" : path);
  const t = typeof title === "object" ? title.absolute : title;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: t, description, url, siteName: SITE.name, type: "website", locale: "en_IN", images: [{ url: abs(image), width: 1200, height: 630, alt: `${SITE.name}: car transport across India` }] },
    twitter: { card: "summary_large_image", title: t, description, images: [abs(image)] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const orgLd = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "MovingCompany"],
  "@id": SITE.url + "/#org",
  address: { "@type": "PostalAddress", streetAddress: SITE.address.line1, addressLocality: `${SITE.address.locality}, ${SITE.address.city}`, addressRegion: SITE.address.region, postalCode: SITE.address.postalCode, addressCountry: SITE.address.country },
  areaServed: { "@type": "Country", name: "India" },
  image: abs("/brand/carflit-og.png"),
  priceRange: "₹₹",
  name: SITE.name,
  url: SITE.url,
  logo: abs("/brand/carflit-icon-512.png"),
  slogan: "Car shifting across India",
  ...(SITE.social && Object.values(SITE.social).some(Boolean) ? { sameAs: Object.values(SITE.social).filter(Boolean) } : {}),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE.url + "/#website",
  name: SITE.name,
  url: SITE.url,
  publisher: { "@id": SITE.url + "/#org" },
  inLanguage: "en-IN",
});

/** crumbs: [["/path", "Label"], …] (Home is added automatically) */
export const breadcrumbLd = (crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["/", "Home"], ...crumbs].map(([href, name], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    ...(href ? { item: abs(href) } : {}),
  })),
});

/** FAQ markup. Only use with FAQs that are visible on the same page. */
export const faqLd = (all) => { const seen = new Set(); const items = all.filter(([q]) => !seen.has(q) && seen.add(q)); return {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
}; };

export const serviceLd = ({ name, description, path, areaServed = ["India"], offers }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: "Car transport",
  description,
  url: abs(path),
  provider: { "@id": SITE.url + "/#org" },
  areaServed: areaServed.map((a) => ({ "@type": a === "India" ? "Country" : "City", name: a })),
  ...(offers
    ? { offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: offers.lo, highPrice: offers.hi, description: "Indicative price range. The final price is fixed in your quote." } }
    : {}),
});

export const howToLd = ({ name, steps }) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
});
