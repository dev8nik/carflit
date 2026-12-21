import { SITE } from "@/lib/site";
import { CITIES } from "@/lib/cities";

export default function sitemap() {
  const pages = ["", "/about-us", "/services", "/car-transport", "/our-process", "/pricing", "/faqs", "/contact-us", "/cities"];
  return [
    ...pages.map((p) => ({ url: SITE.url + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 })),
    ...CITIES.map((c) => ({ url: `${SITE.url}/cities/${c.slug}`, changeFrequency: "monthly", priority: 0.7 })),
  ];
}
