// Builds the written content for each route page from route data, so every page is specific to its two cities.
import { ALT_NAMES, estimate, inr } from "./routes";
import { VEHICLE_OPTIONS } from "./site";

const ALSO = (c) => ALT_NAMES[c.short] || [];
const searchName = (c) => (ALSO(c)[0] && ["Bengaluru", "Kochi", "Kolkata", "Visakhapatnam", "Balasore", "Angul"].includes(c.short) ? ALSO(c)[0] : c.short);
const km = (n) => `${n.toLocaleString("en-IN")} km`;
const pick = (arr, seed) => arr[seed % arr.length];
const seedOf = (s) => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);

export function haulType(d) {
  if (d < 400) return "short";
  if (d < 1200) return "medium";
  return "long";
}

const sameState = (a, b) => a.state === b.state || (a.state.includes(b.state) || b.state.includes(a.state));

/** Title, description and H1 parts. */
export function routeMeta(r) {
  const A = r.from.short, B = r.to.short, b2 = searchName(r.to);
  const full = `Car Transport ${A} to ${B} | ₹${(r.price.lo / 1000).toFixed(1)}k+ · ${r.days.text} Days`;
  return {
    title: full.length <= 58 ? full : `Car Transport ${A} to ${B} | ${r.days.text} Days`,
    description: `Door-to-door car transport ${A} to ${b2 !== B ? `${B} (${b2})` : B}: ~${km(r.km)}, ${r.days.text} days, from ${inr(r.price.lo)}. Insured carrier, photo inspection at both ends. Free quote.`,
  };
}

/** Intro paragraphs (unique per route). */
export function routeIntro(r) {
  const { from: f, to: t } = r;
  const s = seedOf(r.slug);
  const h = haulType(r.km);
  const tName = searchName(t) !== t.short ? `${t.short} (${searchName(t)})` : t.short;
  const opener = pick(
    [
      `Shifting your car from ${f.short} to ${tName}? CarFlit picks it up from your door in ${f.short}, carries it on a car-only carrier and hands it over at your new address in ${t.short}.`,
      `CarFlit’s ${f.short} to ${tName} car transport service is door to door: we collect your car anywhere in ${f.name}, load it on an insured car carrier and deliver it to your doorstep in ${t.short}.`,
      `Moving from ${f.short} to ${tName} and don’t want to drive ${km(r.km)}? Book CarFlit’s car shifting service and your car travels on a carrier while you travel the easy way.`,
    ],
    s
  );
  const haul = {
    short: `At about ${km(r.km)}, this is a short route. Cars usually arrive in ${r.days.text} days, and on busy days we can often send your car on a single-car carrier rather than wait for a full load.`,
    medium: `The road distance is about ${km(r.km)}, and door-to-door delivery usually takes ${r.days.text} days. That includes pickup, loading at our ${f.short} yard, the highway run and the last-mile drop in ${t.short}.`,
    long: `It’s a long-haul route of roughly ${km(r.km)}, crossing several states, so allow ${r.days.text} days door to door. Driving it yourself would mean several days on the road, plus fuel, tolls, overnight stays and wear on your car; a carrier keeps the kilometres off your odometer.`,
  }[h];
  const price = `For a sedan on an open carrier, ${f.short} to ${t.short} car transport charges usually fall between ${inr(r.price.lo)} and ${inr(r.price.hi)}, all in: pickup, transport, delivery, transit insurance and GST. Your quote fixes the exact figure.`;
  return [opener, haul, price];
}

/** Route-specific things to take care of. Returns tiles {icon,title,text}. */
export function routeCare(r) {
  const { from: f, to: t } = r;
  const out = [];
  out.push({ icon: "home", title: `Shifting from ${f.short}`, text: f.local });
  out.push({ icon: "pin", title: `Delivery in ${t.short}`, text: deliveryNote(t) });
  if (!sameState(f, t)) {
    out.push({
      icon: "doc",
      title: "Changing state? Know the RTO rule",
      text: `${f.short} (${f.state}) and ${t.short} (${t.state}) are in different states. You can use your car in ${t.state} on its current number for up to 12 months; if you stay longer, it must be re-registered there (Section 47, Motor Vehicles Act). Get an NOC from your ${f.state} RTO first if you plan to re-register.`,
    });
  } else {
    out.push({ icon: "doc", title: "Same state: no re-registration", text: `${f.short} and ${t.short} are both in ${t.state}, so you don’t need to re-register the car. Just update the address on your RC and insurance after you move.` });
  }
  out.push({ icon: "calendar", title: `Season to watch in ${f.short}`, text: f.season });
  if (t.season && t.season !== f.season) out.push({ icon: "rain", title: `Season to watch in ${t.short}`, text: t.season });
  if (f.region === "Northeast" || t.region === "Northeast") {
    out.push({ icon: "route", title: "Via the Siliguri corridor", text: "Every road route into the Northeast passes through the narrow Siliguri corridor. Monsoon landslides and traffic there can add a day, so keep your delivery date flexible between June and September." });
  }
  if (haulType(r.km) === "long") {
    out.push({ icon: "clock", title: "Plan a buffer day", text: `Long routes like ${f.short} to ${t.short} can lose a day to weather, checkposts or a hub transfer. Plan your first week in ${t.short} without needing the car on day one.` });
  } else if (haulType(r.km) === "short") {
    out.push({ icon: "bolt", title: "Quick turnaround possible", text: `On a ${km(r.km)} route, a car can often be picked up and delivered within ${r.days.text} days. If your dates are tight, ask for express dispatch in your quote.` });
  }
  if ([f.region, t.region].includes("North") && haulType(r.km) !== "short") {
    out.push({ icon: "eye", title: "Winter fog in the north", text: "December and January fog on northern highways slows carriers at night. If you’re moving in those months, expect the later end of the delivery window." });
  }
  out.push({ icon: "battery", title: "Electric or hybrid car?", text: "Tell us at booking. We note the charge level at pickup and delivery, and the car is loaded and unloaded in Park with the handbrake on." });
  return out;
}

function deliveryNote(t) {
  const areas = t.areas.slice(0, 4).join(", ");
  return `We deliver anywhere in ${t.name}, including ${areas}. If your new street is too narrow for a carrier, the car is driven or brought on a flatbed for the last stretch. We confirm the delivery point with you a day before.`;
}

/** Day-by-day plan scaled to transit time. */
export function routeDays(r) {
  const { from: f, to: t } = r;
  const transit = Math.max(1, r.days.lo - 1);
  return [
    { when: "Day 0", icon: "form", title: "Quote & booking", text: `Fixed price for ${f.short} → ${t.short}, pickup slot confirmed.` },
    { when: "Day 1", icon: "camera", title: `Pickup in ${f.short}`, text: "Photo inspection at your door, then loading at our yard." },
    { when: transit > 1 ? `Day 2–${1 + transit}` : "Day 2", icon: "truck", title: "On the highway", text: `About ${km(r.km)}; your coordinator shares updates.` },
    { when: `Day ${r.days.lo}–${r.days.hi}`, icon: "pin", title: `Arrives in ${t.short}`, text: "We call to fix a delivery time that suits you." },
    { when: "Delivery", icon: "checkfill", title: "Handover", text: "Same inspection as pickup, then you sign." },
  ];
}

/** Rates by car type for this route. */
export function routeRates(r) {
  return ["Hatchback", "Sedan", "Compact SUV", "SUV / MUV", "Luxury car"].map((car) => ({
    car,
    open: estimate(r.km, car, "open"),
    enc: estimate(r.km, car, "enclosed"),
  }));
}

/** FAQs for this route (visible on page + FAQ schema). */
export function routeFaqs(r) {
  const { from: f, to: t } = r;
  const s = sameState(f, t);
  const suv = estimate(r.km, "SUV / MUV", "open");
  const enc = estimate(r.km, "Sedan", "enclosed");
  const tAlt = ALSO(t).length ? ` (${ALSO(t).join(", ")})` : "";
  return [
    [`How much does car transport from ${f.short} to ${t.short} cost?`, `A sedan on an open carrier usually costs ${inr(r.price.lo)}–${inr(r.price.hi)}. An SUV is around ${inr(suv.lo)}–${inr(suv.hi)}, and an enclosed carrier for a sedan about ${inr(enc.lo)}–${inr(enc.hi)}. Prices include pickup, delivery, transit insurance and GST. The exact figure depends on your car, the date and your pickup point, and it’s fixed in your quote.`],
    [`How many days does it take to shift a car from ${f.short} to ${t.short}?`, `Usually ${r.days.text} days door to door for about ${km(r.km)}. Your quote gives a delivery window in writing, and your coordinator tells you straight away if anything changes.`],
    [`What is the distance from ${f.short} to ${t.short} by road?`, `Roughly ${km(r.km)} by road, depending on the exact pickup and delivery points.`],
    [`Do you offer door-to-door car shifting from ${f.short} to ${t.short}?`, `Yes. We pick up from your home or office anywhere in ${f.name}, including ${f.areas.slice(0, 3).join(", ")}, and deliver to your address in ${t.name}${tAlt}.`],
    [`Is my car insured from ${f.short} to ${t.short}?`, "Yes. Every booking includes goods-in-transit insurance for the value you declare. Your car is photographed at pickup and inspected again at delivery against those photos."],
    [`Which documents do I need to send my car to ${t.short}?`, "A copy of the RC, a valid insurance policy, a valid PUC certificate and your photo ID. If the car is on a loan, keep the lender’s details handy too."],
    s
      ? [`Do I need to re-register my car in ${t.short}?`, `No. ${f.short} and ${t.short} are in the same state, so re-registration isn’t required. Update the address on your RC and insurance after you move.`]
      : [`Do I need to re-register my car after moving from ${f.short} to ${t.short}?`, `Only if you’ll keep it in ${t.state} for more than 12 months. Then you re-register it there: get an NOC from your ${f.state} RTO, pay road tax in ${t.state}, and claim a pro-rata refund in ${f.state}. If you’re eligible for a BH-series number, you can skip re-registration altogether.`],
    [`Can I keep luggage in my car while it’s transported to ${t.short}?`, "Please don’t. Personal items aren’t covered by transit insurance, and loose items can shift and cause damage. Carry them with you or send them with your household goods."],
    [`Can CarFlit transport my car from ${t.short} back to ${f.short}?`, `Yes. We run the reverse route, ${t.short} to ${f.short}, too, at a similar price and transit time.`],
    [`Is there a car transport service near me in ${f.short}?`, `If you’re anywhere in ${f.name}, yes. We send a driver or flatbed to your door, so you don’t need to bring the car to a depot.`],
  ];
}

/** Natural keyword variants people search for this route. */
export function routeTerms(r) {
  const A = r.from.short, B = r.to.short, b2 = searchName(r.to);
  const set = new Set([
    `car transport ${A} to ${B}`,
    `car shifting service ${A} to ${b2}`,
    `car carrier ${A} to ${B}`,
    `car logistics ${A} to ${B}`,
    `car relocation ${A} to ${b2}`,
    `door to door car transport ${A} to ${B}`,
    `car transport charges ${A} to ${b2}`,
    `${A} to ${B} car shifting cost`,
    `vehicle transport ${A} to ${B}`,
    `car shifting from ${A} to ${B} near me`,
  ]);
  return [...set];
}

export const routeCarTypes = () => VEHICLE_OPTIONS;
