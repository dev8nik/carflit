// Route data for all city pairs. Generated from the 15 cities in lib/cities.js.
// Distances are approximate road kilometres (known routes from lib/cities.js; the rest are estimated
// from map distance and rounded). Prices are INDICATIVE, built from CALC in lib/site.js.
import { CITIES } from "./cities";
import { CALC } from "./site";

const DIST = {
  "Ahmedabad|Bengaluru": 1500,
  "Ahmedabad|Bhubaneswar": 1720,
  "Ahmedabad|Chandigarh": 1170,
  "Ahmedabad|Chennai": 1680,
  "Ahmedabad|Delhi": 950,
  "Ahmedabad|Guwahati": 2430,
  "Ahmedabad|Hyderabad": 1080,
  "Ahmedabad|Indore": 400,
  "Ahmedabad|Jaipur": 670,
  "Ahmedabad|Kochi": 1850,
  "Ahmedabad|Kolkata": 1980,
  "Ahmedabad|Lucknow": 1160,
  "Ahmedabad|Mumbai": 530,
  "Ahmedabad|Pune": 660,
  "Bengaluru|Bhubaneswar": 1460,
  "Bengaluru|Chandigarh": 2400,
  "Bengaluru|Chennai": 345,
  "Bengaluru|Delhi": 2150,
  "Bengaluru|Guwahati": 3000,
  "Bengaluru|Hyderabad": 570,
  "Bengaluru|Indore": 1350,
  "Bengaluru|Jaipur": 1910,
  "Bengaluru|Kochi": 550,
  "Bengaluru|Kolkata": 1910,
  "Bengaluru|Lucknow": 1880,
  "Bengaluru|Mumbai": 985,
  "Bengaluru|Pune": 840,
  "Bhubaneswar|Chandigarh": 1800,
  "Bhubaneswar|Chennai": 1220,
  "Bhubaneswar|Delhi": 1750,
  "Bhubaneswar|Guwahati": 1450,
  "Bhubaneswar|Hyderabad": 1050,
  "Bhubaneswar|Indore": 1300,
  "Bhubaneswar|Jaipur": 1540,
  "Bhubaneswar|Kochi": 1890,
  "Bhubaneswar|Kolkata": 440,
  "Bhubaneswar|Lucknow": 1080,
  "Bhubaneswar|Mumbai": 1670,
  "Bhubaneswar|Pune": 1550,
  "Chandigarh|Chennai": 2440,
  "Chandigarh|Delhi": 250,
  "Chandigarh|Guwahati": 1900,
  "Chandigarh|Hyderabad": 1830,
  "Chandigarh|Indore": 1100,
  "Chandigarh|Jaipur": 530,
  "Chandigarh|Kochi": 2830,
  "Chandigarh|Kolkata": 1790,
  "Chandigarh|Lucknow": 760,
  "Chandigarh|Mumbai": 1650,
  "Chandigarh|Pune": 1700,
  "Chennai|Delhi": 2150,
  "Chennai|Guwahati": 2540,
  "Chennai|Hyderabad": 630,
  "Chennai|Indore": 1430,
  "Chennai|Jaipur": 1970,
  "Chennai|Kochi": 690,
  "Chennai|Kolkata": 1670,
  "Chennai|Lucknow": 1880,
  "Chennai|Mumbai": 1330,
  "Chennai|Pune": 1120,
  "Delhi|Guwahati": 1900,
  "Delhi|Hyderabad": 1570,
  "Delhi|Indore": 810,
  "Delhi|Jaipur": 280,
  "Delhi|Kochi": 2550,
  "Delhi|Kolkata": 1530,
  "Delhi|Lucknow": 550,
  "Delhi|Mumbai": 1420,
  "Delhi|Pune": 1450,
  "Guwahati|Hyderabad": 2200,
  "Guwahati|Indore": 2060,
  "Guwahati|Jaipur": 1950,
  "Guwahati|Kochi": 3180,
  "Guwahati|Kolkata": 1020,
  "Guwahati|Lucknow": 1320,
  "Guwahati|Mumbai": 2620,
  "Guwahati|Pune": 2550,
  "Hyderabad|Indore": 800,
  "Hyderabad|Jaipur": 1340,
  "Hyderabad|Kochi": 1100,
  "Hyderabad|Kolkata": 1450,
  "Hyderabad|Lucknow": 1320,
  "Hyderabad|Mumbai": 710,
  "Hyderabad|Pune": 560,
  "Indore|Jaipur": 590,
  "Indore|Kochi": 1740,
  "Indore|Kolkata": 1570,
  "Indore|Lucknow": 840,
  "Indore|Mumbai": 590,
  "Indore|Pune": 600,
  "Jaipur|Kochi": 2310,
  "Jaipur|Kolkata": 1660,
  "Jaipur|Lucknow": 570,
  "Jaipur|Mumbai": 1150,
  "Jaipur|Pune": 1170,
  "Kochi|Kolkata": 2330,
  "Kochi|Lucknow": 2380,
  "Kochi|Mumbai": 1360,
  "Kochi|Pune": 1210,
  "Kolkata|Lucknow": 990,
  "Kolkata|Mumbai": 2020,
  "Kolkata|Pune": 1930,
  "Lucknow|Mumbai": 1460,
  "Lucknow|Pune": 1440,
  "Mumbai|Pune": 150,
};

// Names people search with, besides the official one.
export const ALT_NAMES = {
  Bengaluru: ["Bangalore"],
  Delhi: ["Delhi NCR", "Gurgaon", "Noida"],
  Kochi: ["Cochin", "Ernakulam"],
  Kolkata: ["Calcutta"],
  Chandigarh: ["Mohali", "Panchkula"],
  Pune: ["Pimpri-Chinchwad"],
  Mumbai: ["Navi Mumbai", "Thane"],
  Hyderabad: ["Secunderabad"],
  Chennai: [],
  Ahmedabad: ["Gandhinagar"],
  Jaipur: [],
  Lucknow: [],
  Indore: [],
  Bhubaneswar: ["Cuttack"],
  Guwahati: [],
};

const bySlug = Object.fromEntries(CITIES.map((c) => [c.slug, c]));
export const distanceKm = (a, b) => DIST[[a, b].sort().join("|")];

/** Typical door-to-door transit days for a distance. */
export function transitDays(km) {
  const lo = Math.max(1, Math.round(km / 300));
  return { lo, hi: lo + 1, text: `${lo}–${lo + 1}` };
}

const round500 = (n) => Math.round(n / 500) * 500;
/** Indicative price range for a distance, car type and carrier. */
export function estimate(km, car = "Sedan", carrier = "open") {
  const pts = CALC.anchors;
  let i = pts.findIndex((p) => p[0] >= km);
  if (i <= 0) i = i === 0 ? 1 : pts.length - 1;
  const [k0, lo0, hi0] = pts[i - 1];
  const [k1, lo1, hi1] = pts[i];
  const t = Math.min(1.25, Math.max(0, (km - k0) / (k1 - k0)));
  const m = (CALC.car[car] ?? 1) * (CALC.carrier[carrier] ?? 1);
  return { lo: round500((lo0 + (lo1 - lo0) * t) * m), hi: round500((hi0 + (hi1 - hi0) * t) * m) };
}
export const inr = (n) => "₹" + n.toLocaleString("en-IN");

export function routeSlug(from, to) {
  return `${from.slug}-to-${to.slug}`;
}

/** Every ordered pair: 15 × 14 = 210 routes. */
export const ROUTES = CITIES.flatMap((from) =>
  CITIES.filter((to) => to.slug !== from.slug).map((to) => {
    const km = distanceKm(from.short, to.short);
    return { slug: routeSlug(from, to), from, to, km, days: transitDays(km), price: estimate(km) };
  })
);
const ROUTE_MAP = Object.fromEntries(ROUTES.map((r) => [r.slug, r]));
export const getRoute = (slug) => ROUTE_MAP[slug];
export const routesFrom = (citySlug) => ROUTES.filter((r) => r.from.slug === citySlug).sort((a, b) => a.km - b.km);
export const routesTo = (citySlug) => ROUTES.filter((r) => r.to.slug === citySlug).sort((a, b) => a.km - b.km);
export const getCityBySlug = (s) => bySlug[s];

// Most-searched pairs, shown on the home page and hubs.
export const POPULAR = [
  "pune-to-bengaluru", "mumbai-to-bengaluru", "delhi-to-bengaluru", "bengaluru-to-hyderabad", "delhi-to-mumbai",
  "pune-to-delhi", "bengaluru-to-chennai", "hyderabad-to-pune", "mumbai-to-delhi", "chennai-to-bengaluru",
  "kolkata-to-bengaluru", "delhi-to-pune", "mumbai-to-hyderabad", "bengaluru-to-pune", "delhi-to-kolkata", "ahmedabad-to-mumbai",
].map(getRoute).filter(Boolean);
