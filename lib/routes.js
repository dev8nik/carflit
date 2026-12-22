// Route data for all city pairs. Generated from the cities in lib/cities.js.
// Distances are approximate road kilometres (known routes from lib/cities.js; the rest are estimated
// from map distance and rounded). Prices are INDICATIVE, built from CALC in lib/site.js.
import { CITIES } from "./cities";
import { CALC } from "./site";

const DIST = {
  "Ahmedabad|Angul": 1610,
  "Ahmedabad|Balasore": 1820,
  "Ahmedabad|Bengaluru": 1500,
  "Ahmedabad|Bhubaneswar": 1720,
  "Ahmedabad|Chandigarh": 1170,
  "Ahmedabad|Chennai": 1680,
  "Ahmedabad|Cuttack": 1720,
  "Ahmedabad|Delhi": 950,
  "Ahmedabad|Durgapur": 1840,
  "Ahmedabad|Guwahati": 2430,
  "Ahmedabad|Hyderabad": 1080,
  "Ahmedabad|Indore": 400,
  "Ahmedabad|Jaipur": 670,
  "Ahmedabad|Kochi": 1850,
  "Ahmedabad|Kolkata": 1980,
  "Ahmedabad|Lucknow": 1160,
  "Ahmedabad|Mumbai": 530,
  "Ahmedabad|Paradip": 1810,
  "Ahmedabad|Pune": 660,
  "Ahmedabad|Visakhapatnam": 1540,
  "Angul|Balasore": 300,
  "Angul|Bengaluru": 1450,
  "Angul|Bhubaneswar": 150,
  "Angul|Chandigarh": 1690,
  "Angul|Chennai": 1230,
  "Angul|Cuttack": 125,
  "Angul|Delhi": 1440,
  "Angul|Durgapur": 460,
  "Angul|Guwahati": 1320,
  "Angul|Hyderabad": 970,
  "Angul|Indore": 1200,
  "Angul|Jaipur": 1420,
  "Angul|Kochi": 1880,
  "Angul|Kolkata": 530,
  "Angul|Lucknow": 970,
  "Angul|Mumbai": 1580,
  "Angul|Paradip": 200,
  "Angul|Pune": 1470,
  "Angul|Visakhapatnam": 490,
  "Balasore|Bengaluru": 1680,
  "Balasore|Bhubaneswar": 210,
  "Balasore|Chandigarh": 1760,
  "Balasore|Chennai": 1430,
  "Balasore|Cuttack": 185,
  "Balasore|Delhi": 1540,
  "Balasore|Durgapur": 300,
  "Balasore|Guwahati": 1150,
  "Balasore|Hyderabad": 1220,
  "Balasore|Indore": 1410,
  "Balasore|Jaipur": 1570,
  "Balasore|Kochi": 2100,
  "Balasore|Kolkata": 235,
  "Balasore|Lucknow": 1040,
  "Balasore|Mumbai": 1820,
  "Balasore|Paradip": 170,
  "Balasore|Pune": 1720,
  "Balasore|Visakhapatnam": 700,
  "Bengaluru|Bhubaneswar": 1460,
  "Bengaluru|Chandigarh": 2400,
  "Bengaluru|Chennai": 345,
  "Bengaluru|Cuttack": 1480,
  "Bengaluru|Delhi": 2150,
  "Bengaluru|Durgapur": 1910,
  "Bengaluru|Guwahati": 3000,
  "Bengaluru|Hyderabad": 570,
  "Bengaluru|Indore": 1350,
  "Bengaluru|Jaipur": 1910,
  "Bengaluru|Kochi": 550,
  "Bengaluru|Kolkata": 1910,
  "Bengaluru|Lucknow": 1880,
  "Bengaluru|Mumbai": 985,
  "Bengaluru|Paradip": 1540,
  "Bengaluru|Pune": 840,
  "Bengaluru|Visakhapatnam": 990,
  "Bhubaneswar|Chandigarh": 1800,
  "Bhubaneswar|Chennai": 1220,
  "Bhubaneswar|Cuttack": 28,
  "Bhubaneswar|Delhi": 1750,
  "Bhubaneswar|Durgapur": 480,
  "Bhubaneswar|Guwahati": 1450,
  "Bhubaneswar|Hyderabad": 1050,
  "Bhubaneswar|Indore": 1300,
  "Bhubaneswar|Jaipur": 1540,
  "Bhubaneswar|Kochi": 1890,
  "Bhubaneswar|Kolkata": 440,
  "Bhubaneswar|Lucknow": 1080,
  "Bhubaneswar|Mumbai": 1670,
  "Bhubaneswar|Paradip": 120,
  "Bhubaneswar|Pune": 1550,
  "Bhubaneswar|Visakhapatnam": 445,
  "Chandigarh|Chennai": 2440,
  "Chandigarh|Cuttack": 1790,
  "Chandigarh|Delhi": 250,
  "Chandigarh|Durgapur": 1610,
  "Chandigarh|Guwahati": 1900,
  "Chandigarh|Hyderabad": 1830,
  "Chandigarh|Indore": 1100,
  "Chandigarh|Jaipur": 530,
  "Chandigarh|Kochi": 2830,
  "Chandigarh|Kolkata": 1790,
  "Chandigarh|Lucknow": 760,
  "Chandigarh|Mumbai": 1650,
  "Chandigarh|Paradip": 1860,
  "Chandigarh|Pune": 1700,
  "Chandigarh|Visakhapatnam": 1950,
  "Chennai|Cuttack": 1240,
  "Chennai|Delhi": 2150,
  "Chennai|Durgapur": 1690,
  "Chennai|Guwahati": 2540,
  "Chennai|Hyderabad": 630,
  "Chennai|Indore": 1430,
  "Chennai|Jaipur": 1970,
  "Chennai|Kochi": 690,
  "Chennai|Kolkata": 1670,
  "Chennai|Lucknow": 1880,
  "Chennai|Mumbai": 1330,
  "Chennai|Paradip": 1290,
  "Chennai|Pune": 1120,
  "Chennai|Visakhapatnam": 790,
  "Cuttack|Delhi": 1540,
  "Cuttack|Durgapur": 495,
  "Cuttack|Guwahati": 1320,
  "Cuttack|Hyderabad": 1040,
  "Cuttack|Indore": 1300,
  "Cuttack|Jaipur": 1530,
  "Cuttack|Kochi": 1910,
  "Cuttack|Kolkata": 420,
  "Cuttack|Lucknow": 1060,
  "Cuttack|Mumbai": 1680,
  "Cuttack|Paradip": 90,
  "Cuttack|Pune": 1560,
  "Cuttack|Visakhapatnam": 510,
  "Delhi|Durgapur": 1410,
  "Delhi|Guwahati": 1900,
  "Delhi|Hyderabad": 1570,
  "Delhi|Indore": 810,
  "Delhi|Jaipur": 280,
  "Delhi|Kochi": 2550,
  "Delhi|Kolkata": 1530,
  "Delhi|Lucknow": 550,
  "Delhi|Mumbai": 1420,
  "Delhi|Paradip": 1620,
  "Delhi|Pune": 1450,
  "Delhi|Visakhapatnam": 1660,
  "Durgapur|Guwahati": 870,
  "Durgapur|Hyderabad": 1400,
  "Durgapur|Indore": 1440,
  "Durgapur|Jaipur": 1490,
  "Durgapur|Kochi": 2340,
  "Durgapur|Kolkata": 170,
  "Durgapur|Lucknow": 900,
  "Durgapur|Mumbai": 1930,
  "Durgapur|Paradip": 450,
  "Durgapur|Pune": 1840,
  "Durgapur|Visakhapatnam": 950,
  "Guwahati|Hyderabad": 2200,
  "Guwahati|Indore": 2060,
  "Guwahati|Jaipur": 1950,
  "Guwahati|Kochi": 3180,
  "Guwahati|Kolkata": 1020,
  "Guwahati|Lucknow": 1320,
  "Guwahati|Mumbai": 2620,
  "Guwahati|Paradip": 1320,
  "Guwahati|Pune": 2550,
  "Guwahati|Visakhapatnam": 1810,
  "Hyderabad|Indore": 800,
  "Hyderabad|Jaipur": 1340,
  "Hyderabad|Kochi": 1100,
  "Hyderabad|Kolkata": 1450,
  "Hyderabad|Lucknow": 1320,
  "Hyderabad|Mumbai": 710,
  "Hyderabad|Paradip": 1120,
  "Hyderabad|Pune": 560,
  "Hyderabad|Visakhapatnam": 620,
  "Indore|Jaipur": 590,
  "Indore|Kochi": 1740,
  "Indore|Kolkata": 1570,
  "Indore|Lucknow": 840,
  "Indore|Mumbai": 590,
  "Indore|Paradip": 1400,
  "Indore|Pune": 600,
  "Indore|Visakhapatnam": 1160,
  "Jaipur|Kochi": 2310,
  "Jaipur|Kolkata": 1660,
  "Jaipur|Lucknow": 570,
  "Jaipur|Mumbai": 1150,
  "Jaipur|Paradip": 1620,
  "Jaipur|Pune": 1170,
  "Jaipur|Visakhapatnam": 1560,
  "Kochi|Kolkata": 2330,
  "Kochi|Lucknow": 2380,
  "Kochi|Mumbai": 1360,
  "Kochi|Paradip": 1960,
  "Kochi|Pune": 1210,
  "Kochi|Visakhapatnam": 1400,
  "Kolkata|Lucknow": 990,
  "Kolkata|Mumbai": 2020,
  "Kolkata|Paradip": 400,
  "Kolkata|Pune": 1930,
  "Kolkata|Visakhapatnam": 880,
  "Lucknow|Mumbai": 1460,
  "Lucknow|Paradip": 1130,
  "Lucknow|Pune": 1440,
  "Lucknow|Visakhapatnam": 1280,
  "Mumbai|Paradip": 1770,
  "Mumbai|Pune": 150,
  "Mumbai|Visakhapatnam": 1350,
  "Paradip|Pune": 1650,
  "Paradip|Visakhapatnam": 560,
  "Pune|Visakhapatnam": 1220,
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
  Bhubaneswar: [],
  Guwahati: [],
  Visakhapatnam: ["Vizag", "Vishakhapatnam"],
  Durgapur: [],
  Cuttack: [],
  Balasore: ["Baleshwar", "Baleswar"],
  Angul: ["Anugul"],
  Paradip: ["Paradeep"],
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

// Which city pairs get a route page:
// - every pair among the original 15 major cities;
// - each newer city (tier "regional") with the main hubs below and with the other regional cities;
// - never pairs closer than 60 km (e.g. Bhubaneswar–Cuttack), which don't need a carrier.
const HUBS_FOR_REGIONAL = ["delhi", "mumbai", "bengaluru", "hyderabad", "chennai", "kolkata", "pune", "ahmedabad", "bhubaneswar", "guwahati"];
const wanted = (a, b) => {
  const ra = a.tier === "regional", rb = b.tier === "regional";
  if (!ra && !rb) return true;
  if (ra && rb) return true;
  return HUBS_FOR_REGIONAL.includes(ra ? b.slug : a.slug);
};
export const ROUTES = CITIES.flatMap((from) =>
  CITIES.filter((to) => to.slug !== from.slug && wanted(from, to)).map((to) => {
    const km = distanceKm(from.short, to.short);
    return { slug: routeSlug(from, to), from, to, km, days: transitDays(km), price: estimate(km) };
  })
).filter((r) => r.km >= 60);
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
