import { SITE } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { ROUTES, POPULAR } from "@/lib/routes";

const TOP = new Set(POPULAR.map((r) => r.slug));
const now = new Date();

export default function sitemap() {
  const pages = [
    ["", 1], ["/car-transport", 0.95], ["/car-transport-routes", 0.9], ["/cities", 0.9], ["/car-transport-cost-calculator", 0.9],
    ["/car-shifting-guide", 0.85], ["/car-transport-odisha", 0.85], ["/blog", 0.8], ["/services", 0.8], ["/pricing", 0.85], ["/our-process", 0.7], ["/faqs", 0.7], ["/about-us", 0.6], ["/contact-us", 0.6],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: SITE.url + p, lastModified: now, changeFrequency: "weekly", priority })),
    ...CITIES.map((c) => ({ url: `${SITE.url}/cities/${c.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.85 })),
    ...ROUTES.map((r) => ({ url: `${SITE.url}/car-transport/${r.slug}`, lastModified: now, changeFrequency: "monthly", priority: TOP.has(r.slug) ? 0.8 : 0.6 })),
  ];
}
