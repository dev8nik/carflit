import * as S from "@/components/sections";
import * as I from "@/lib/infographics";
import { CITIES } from "@/lib/cities";
import { ROUTES, inr, estimate, distanceKm } from "@/lib/routes";
import { PHASES, DOCUMENTS } from "@/lib/guide";
import { pageMeta, faqLd, serviceLd } from "@/lib/seo";
import { RATE_CARD } from "@/lib/site";

export const metadata = pageMeta({
  title: "Car Transport in Odisha: Bhubaneswar, Cuttack, Paradip",
  description: "Door-to-door car transport across Odisha with CarFlit’s local network in Bhubaneswar, Cuttack, Paradip, Angul and Balasore, to Kolkata, Hyderabad and beyond.",
  path: "/car-transport-odisha",
});

const ODISHA = CITIES.filter((c) => c.state === "Odisha");
const odishaSlugs = new Set(ODISHA.map((c) => c.slug));
const within = ROUTES.filter((r) => odishaSlugs.has(r.from.slug) && odishaSlugs.has(r.to.slug)).sort((a, b) => a.km - b.km);
const outward = ROUTES.filter((r) => odishaSlugs.has(r.from.slug) && !odishaSlugs.has(r.to.slug) && ["kolkata", "hyderabad", "bengaluru", "chennai", "delhi", "mumbai", "pune", "visakhapatnam"].includes(r.to.slug))
  .sort((a, b) => a.from.short.localeCompare(b.from.short) || a.km - b.km);
const link = (r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` });

const bk = distanceKm("Bhubaneswar", "Kolkata");
const bkp = estimate(bk);
const FAQS = [
  ["Does CarFlit have its own network in Odisha?", "Yes. Odisha is one of our strongest regions, with operations in Bhubaneswar, Cuttack, Paradip, Angul and Balasore. That means quicker pickups and more frequent carriers in and out of the state."],
  ["How much does car transport from Bhubaneswar to Kolkata cost?", `About ${bk} km by road. For a sedan on an open carrier it’s typically ${inr(bkp.lo)}–${inr(bkp.hi)}, including pickup, delivery, insurance and GST. Your quote fixes the exact price.`],
  ["Do you shift cars within Odisha, for example Angul to Bhubaneswar?", "Yes. We run routes between Bhubaneswar, Cuttack, Paradip, Angul and Balasore. For very short hops like Bhubaneswar–Cuttack, a driver is usually cheaper than a carrier, and we’ll tell you so."],
  ["I’m being transferred from NALCO, MCL, IOCL or the port. Can you help?", "Yes. Industrial and PSU transfers are a big part of our Odisha work. We know the township gate rules in Nalco Nagar, Talcher, Kaniha and the Paradip townships, and we can share an invoice for your reimbursement claim."],
  ["My car has an Odisha (OD) number. Do I need to re-register it after moving?", "Only if you keep it in another state for more than 12 months. Then you’ll need an NOC from your Odisha RTO and to pay road tax in the new state. If you’re eligible for a BH-series number, you can skip re-registration."],
  ["Does cyclone season affect car transport in Odisha?", "It can. Coastal Odisha gets cyclones around May and in October–November. When the IMD issues a warning, we hold dispatch and give you a new date the same day."],
];

export default function OdishaPage() {
  return (
    <>
      <S.JsonLd data={[serviceLd({ name: "Car transport in Odisha", description: "Door-to-door car transport within and from Odisha.", path: "/car-transport-odisha", areaServed: ODISHA.map((c) => c.short) }), faqLd(FAQS)]} />
      <S.PageHero
        crumbs={[["/cities", "Cities"], [null, "Odisha"]]}
        kicker="Our strongest network"
        title="Car Transport in"
        hl="Odisha"
        lead="From the capital to the coast to the industrial belt: CarFlit picks up and delivers cars across Bhubaneswar, Cuttack, Paradip, Angul and Balasore, with our own teams on the ground."
        bullets={["Local teams in 5 Odisha cities", "Frequent carriers on NH 16 and NH 55", "Experienced with PSU & township transfers"]}
        form={{ title: "Odisha car transport quote", defaultFrom: "Bhubaneswar", source: "odisha" }}
      />
      <S.StatCards kicker="Odisha at a glance" title="Why Odisha customers" hl="choose CarFlit" items={[
        { icon: "pin", n: String(ODISHA.length), label: "Odisha cities with local teams", note: "pickup & delivery" },
        { icon: "route", n: String(within.length + outward.length) + "+", label: "routes in and out of Odisha", note: "door to door" },
        { icon: "truck", n: "NH 16", label: "east-coast corridor", note: "Kolkata – Chennai" },
        { icon: "camera", n: "2", label: "photo inspections", note: "pickup & delivery" },
      ]} />
      <S.LinkGrid tint kicker="City pages" title="Odisha cities" hl="we serve" items={ODISHA.map((c) => ({ href: `/cities/${c.slug}`, title: `Car transport in ${c.short}`, meta: c.areas.slice(0, 3).join(", "), sub: "Local pickup team" }))} />
      <S.Prose
        toc={false}
        blocks={[
          {
            h: "A car transport network built around Odisha",
            p: [
              "Most national car transport companies treat Odisha as a stop on the way to somewhere else. For CarFlit it’s home ground. Our teams in Bhubaneswar, Cuttack, Paradip, Angul and Balasore handle pickups themselves, so you deal with people who know the city, the township gates and the best loading points.",
              "Two highways carry most of our Odisha traffic. NH 16 runs along the coast from Kolkata through Balasore, Cuttack and Bhubaneswar towards Visakhapatnam and Chennai. NH 55 links Cuttack with Angul and the industrial belt inland. Paradip connects to NH 16 near Cuttack.",
            ],
            list: [
              "**Bhubaneswar & Cuttack**: the twin cities, with frequent carriers to Kolkata, Hyderabad, Bengaluru and Chennai.",
              "**Paradip**: port, refinery and fertiliser townships; regular runs to Cuttack and Bhubaneswar.",
              "**Angul & Talcher**: NALCO, MCL and NTPC transfers; carriers via NH 55.",
              "**Balasore**: on NH 16 with carriers passing daily in both directions.",
            ],
          },
        ]}
      />
      <S.IndiaRoutes tint kicker="Route map" title="Odisha routes on" hl="the map" hubs={[{ from: "Bhubaneswar", to: ["Kolkata", "Visakhapatnam", "Balasore", "Hyderabad"] }]} />
      <S.LinkGrid kicker="Within Odisha" title="Car shifting" hl="within Odisha" items={within.map(link)} cols={4} />
      <S.LinkGrid tint kicker="Out of Odisha" title="Car transport from Odisha to" hl="major cities" items={outward.map(link)} cols={4} />
      <S.Tiles kicker="Know before you move" title="Odisha-specific" hl="tips" cols={3} items={[
        { icon: "rain", title: "Cyclone seasons", text: "Coastal Odisha sees cyclones around May and in October–November. We watch IMD warnings before every dispatch and reschedule the same day if needed." },
        { icon: "calendar", title: "Durga Puja & Bali Yatra", text: "Carriers fill up fast around Durga Puja, and Cuttack’s Bali Yatra in November brings heavy city traffic. Book early if you’re moving then." },
        { icon: "briefcase", title: "Township transfers", text: "NALCO, MCL, NTPC, IOCL, PPL and port townships each have gate rules. Tell us your township and we’ll arrange the pickup slot." },
        { icon: "battery", title: "Summer heat inland", text: "Angul and Talcher get extremely hot in April–June. We check the battery at pickup and note it on the report." },
        { icon: "doc", title: "OD registration", text: "Moving your OD-registered car out of state for more than 12 months? You’ll need an NOC from your Odisha RTO before re-registering." },
        { icon: "route", title: "Narrow old-city lanes", text: "In old Cuttack and Bhubaneswar’s Old Town, we drive or flatbed your car to a wider road for loading." },
      ]} />
      <S.RateCard card={RATE_CARD} tint title="Odisha car transport" hl="rate card" lead="The same transparent rates apply across Odisha." />
      <S.PhaseChecklist title="Before, during and after" hl="your car move" cols={PHASES} link={["/car-shifting-guide", "Read the complete car shifting guide"]} />
      <S.Tiles kicker="Paperwork" title="Documents to keep" hl="ready" items={DOCUMENTS} cols={3} style="tint" />
      <S.FAQ kicker="Odisha FAQs" title="Car transport in Odisha:" hl="questions" items={FAQS} />
      <S.CtaQuote title="Moving a car in or out of Odisha?" sub="Four details and your number. Our Odisha team calls you back with a fixed price." form={{ defaultFrom: "Bhubaneswar", source: "odisha-cta" }} />
    </>
  );
}
