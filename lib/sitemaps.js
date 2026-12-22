// Sitemap builders: /sitemap.xml is an index pointing to /sitemap-pages.xml (web pages) and /sitemap-posts.xml (blog posts).
import { SITE } from "./site";
import { CITIES } from "./cities";
import { ROUTES, POPULAR } from "./routes";
import { getPosts } from "./blog";

const today = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const urlset = (items) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  items.map((i) => `  <url><loc>${esc(i.loc)}</loc><lastmod>${i.lastmod}</lastmod><changefreq>${i.freq}</changefreq><priority>${i.priority}</priority></url>`).join("\n") +
  `\n</urlset>\n`;

export function pagesXml() {
  const top = new Set(POPULAR.map((r) => r.slug));
  const pages = [
    ["", 1], ["/car-transport", 0.95], ["/car-transport-routes", 0.9], ["/cities", 0.9], ["/car-transport-odisha", 0.85],
    ["/car-transport-cost-calculator", 0.9], ["/car-shifting-guide", 0.85], ["/pricing", 0.85], ["/services", 0.8],
    ["/our-process", 0.7], ["/faqs", 0.7], ["/about-us", 0.6], ["/contact-us", 0.6], ["/blog", 0.7],
  ];
  return urlset([
    ...pages.map(([p, priority]) => ({ loc: SITE.url + p, lastmod: today, freq: "weekly", priority })),
    ...CITIES.map((c) => ({ loc: `${SITE.url}/cities/${c.slug}`, lastmod: today, freq: "weekly", priority: 0.85 })),
    ...ROUTES.map((r) => ({ loc: `${SITE.url}/car-transport/${r.slug}`, lastmod: today, freq: "monthly", priority: top.has(r.slug) ? 0.8 : 0.6 })),
  ]);
}

export function postsXml() {
  return urlset(getPosts().map((p) => ({ loc: `${SITE.url}/blog/${p.slug}`, lastmod: p.updated, freq: "monthly", priority: 0.7 })));
}

export function indexXml() {
  const latestPost = getPosts().reduce((m, p) => (p.updated > m ? p.updated : m), "2026-01-01");
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <sitemap><loc>${SITE.url}/sitemap-pages.xml</loc><lastmod>${today}</lastmod></sitemap>\n` +
    `  <sitemap><loc>${SITE.url}/sitemap-posts.xml</loc><lastmod>${latestPost}</lastmod></sitemap>\n` +
    `</sitemapindex>\n`
  );
}

export const xmlResponse = (body) => new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
