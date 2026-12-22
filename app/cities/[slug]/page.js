import { notFound } from "next/navigation";
import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES, getCity } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { routesFrom, routesTo, inr, ALT_NAMES, estimate } from "@/lib/routes";
import { PHASES, DOCUMENTS } from "@/lib/guide";
import { pageMeta, faqLd, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

const alt = (c) => (ALT_NAMES[c.short]?.length ? ` (${ALT_NAMES[c.short].slice(0, 2).join(", ")})` : "");

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  const out = routesFrom(c.slug);
  return pageMeta({
    title: c.short.length > 8 ? `Car Transport in ${c.short}: Door-to-Door Car Shifting` : `Car Transport Service in ${c.short}: Door-to-Door Shifting`,
    description: `Car transport & car shifting service in ${c.short}: doorstep pickup in ${c.areas.slice(0, 2).join(", ")} & more, to ${out.length} cities. From ${inr(out[0].price.lo)}, insured. Free quote.`,
    path: `/cities/${c.slug}`,
  });
}

export default async function CityPage({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  const out = routesFrom(c.slug);
  const into = routesTo(c.slug);
  const nearest = out[0];
  const farthest = out[out.length - 1];
  const sedanNear = estimate(nearest.km);
  const faqs = [
    [`What is the cost of car transport from ${c.short}?`, `It depends on the destination and your car. For a sedan on an open carrier, ${c.short} to ${nearest.to.short} (~${nearest.km.toLocaleString("en-IN")} km) is about ${inr(sedanNear.lo)}–${inr(sedanNear.hi)}, and ${c.short} to ${farthest.to.short} (~${farthest.km.toLocaleString("en-IN")} km) about ${inr(farthest.price.lo)}–${inr(farthest.price.hi)}. Prices include pickup, delivery, insurance and GST.`],
    [`Which is the best car transport service in ${c.short}?`, `Look for a company that gives an all-in written quote, a consignment note, transit insurance and a photo inspection at both ends, and uses car-only carriers. CarFlit does all of these on every ${c.short} booking.`],
    [`Do you offer car shifting near me in ${c.short}?`, `Yes. We pick up from anywhere in ${c.name}, including ${c.areas.slice(0, 5).join(", ")}. You don’t need to bring the car to a depot.`],
    [`How many days does car transport from ${c.short} take?`, `From ${nearest.days.text} days to nearby cities like ${nearest.to.short}, up to ${farthest.days.text} days for long routes like ${farthest.to.short}. Your quote gives a delivery window in writing.`],
    [`Can you deliver a car into ${c.short} from another city?`, `Yes. We deliver into ${c.short} from all the cities we serve, with the same doorstep delivery and inspection.`],
    [`Do I need to re-register my car if I move to ${c.short}?`, `If your car is registered outside ${c.state} and you’ll keep it in ${c.short} for more than 12 months, yes. You’ll need an NOC from your current RTO and to pay road tax in ${c.state}. BH-series cars don’t need re-registration.`],
    [`What documents do I need for car transport from ${c.short}?`, "An RC copy, valid insurance, a valid PUC certificate and your photo ID."],
    [`Do you transport luxury and electric cars from ${c.short}?`, "Yes. Luxury and classic cars go on an enclosed carrier with a higher declared value. For electric cars we note the charge level at pickup and delivery."],
    ...C.BASE_FAQ.slice(2, 4),
  ];

  return (
    <>
      <S.JsonLd data={[serviceLd({ name: `Car transport service in ${c.short}`, description: `Door-to-door car transport from and to ${c.name}.`, path: `/cities/${c.slug}`, areaServed: [c.short] }), faqLd(faqs)]} />
      {/* 1 */}
      <S.PageHero
        crumbs={[["/cities", "Cities"], [null, c.short]]}
        kicker={`${c.state} · ${c.region} India`}
        title="Car Transport Service in"
        hl={c.short}
        lead={`Moving out of or into ${c.name}${alt(c)}? CarFlit picks up your car from your door and delivers it to ${out.length} cities across India, with an inspection at both ends.`}
        bullets={[c.blurb, `${c.short} → ${nearest.to.short} in ${nearest.days.text} days, from ${inr(nearest.price.lo)}`, "Insurance, GST & doorstep pickup included"]}
        form={{ title: `Quote from ${c.short}`, defaultFrom: c.short, source: `city-${c.slug}` }}
      />
      {/* 2 */}
      <S.FeatureStrip items={C.STRIP} />
      {/* 3 */}
      <S.StatCards kicker={`${c.short} at a glance`} title="Car transport from" hl={c.short} items={[
        { icon: "route", n: String(out.length), label: "cities we deliver to", note: `from ${c.short}` },
        { icon: "pin", n: `${c.areas.length}+`, label: `areas covered in ${c.short}`, note: "doorstep pickup" },
        { icon: "clock", n: nearest.days.text, label: "days to the nearest city", note: nearest.to.short },
        { icon: "camera", n: "2", label: "photo inspections", note: "pickup and delivery" },
      ]} />
      {/* 4 all routes from */}
      <S.LinkGrid
        tint
        id="routes-from"
        kicker={`${c.short} to all cities`}
        title="Car transport routes from"
        hl={c.short}
        lead={`Tap a route for its distance, transit time, charges by car type and a moving guide.`}
        items={out.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${c.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
      />
      {/* 5 story */}
      <S.SplitStory
        kicker={`Moving in ${c.short}`}
        title={`What’s different about`}
        hl={c.short}
        paras={[
          c.local,
          `From ${c.short}, our shortest route is to ${nearest.to.short} (about ${nearest.km.toLocaleString("en-IN")} km, ${nearest.days.text} days). The longest is to ${farthest.to.short} (about ${farthest.km.toLocaleString("en-IN")} km, ${farthest.days.text} days). Every quote comes with a delivery window in writing.`,
        ]}
        noteTitle="Seasonal note"
        note={c.season}
      />
      {/* 6 content */}
      <S.Prose
        toc={false}
        blocks={[
          {
            h: `Car shifting service in ${c.short}: how CarFlit works`,
            p: [
              `CarFlit is a car-only transport service. In ${c.short}, that means one coordinator, a photo inspection at your door, a car-only carrier and a fixed, all-inclusive price, whether you’re moving to ${nearest.to.short} next week or across the country to ${farthest.to.short}.`,
              `People search for us in different ways: car transport in ${c.short}, car shifting service in ${c.short}, car carrier service, car relocation or car logistics. It’s all the same thing: your car goes on a truck instead of you driving it, door to door.`,
            ],
            list: [
              `**Doorstep pickup** anywhere in ${c.name}`,
              "**Open or enclosed carrier**, your choice",
              "**Transit insurance and GST** included in the price",
              "**Inspection report** at pickup and delivery",
              `**Delivery** to ${out.length} cities and towns on our routes`,
            ],
            links: [...(c.state === "Odisha" ? [["/car-transport-odisha", "Car transport across Odisha"]] : []), ["/car-shifting-guide", "Car shifting guide"], ["/car-transport-cost-calculator", "Cost calculator"], ["/pricing", "Pricing"]],
          },
        ]}
      />
      {/* 7 map */}
      <S.IndiaRoutes tint kicker="Route map" title="Where cars go from" hl={c.short} lead={`Main routes out of ${c.short}.`} hubs={[{ from: c.short, to: out.slice(0, 8).map((r) => r.to.short) }]} />
      {/* 8 areas */}
      <S.Chips kicker="Doorstep pickup" title="Areas we cover in" hl={c.short} lead={`These are just the areas we visit most. If you’re anywhere in ${c.name}, we’ll come to you.`} chips={c.areas} />
      {/* 9 distances */}
      <S.BarChart tint kicker="Distances" title={`Routes from ${c.short}`} hl="by distance" items={out.slice(0, 8).map((r) => ({ label: `${c.short} → ${r.to.short}`, sub: `${r.days.text} days`, value: r.km, display: `~${r.km.toLocaleString("en-IN")} km` }))} note="Approximate road distance. Transit days are indicative." />
      {/* 10 process */}
      <S.ProcessRoute
        kicker="How it works"
        title="Shifting a car from"
        hl={c.short}
        steps={[
          { title: "Quote", text: `Tell us your car and where it’s going from ${c.short}. You’ll get a fixed price on the call.` },
          { title: "Doorstep inspection", text: `Our ${c.short} crew comes to your home or office and does a photo walk-around with you.` },
          { title: "Local yard", text: `Your car goes to our ${c.short} loading point and is loaded onto the carrier.` },
          { title: "On the highway", text: "Your coordinator sends you updates as the car moves between hubs." },
          { title: "Handover", text: "Delivered to your new door, inspected and compared with the pickup photos." },
        ]}
      />
      {/* 11 price */}
      <S.PriceTable lead={`Indicative door-to-door prices for a sedan from ${c.short}, with GST and transit insurance included.`} />
      {/* 12 checklist */}
      <S.PhaseChecklist tint title="Before, during and after" hl="shifting your car" cols={PHASES} link={["/car-shifting-guide", "Read the full car shifting guide"]} />
      {/* 13 documents */}
      <S.Tiles kicker="Paperwork" title="Documents to keep" hl="ready" items={DOCUMENTS} cols={3} />
      {/* 14 carriers */}
      <S.OptionCards kicker="Carrier options" title="Choose how it leaves" hl={c.short} items={C.CARRIERS} />
      {/* 15 into city */}
      <S.LinkGrid
        tint
        kicker={`Moving to ${c.short}?`}
        title="Car transport to"
        hl={c.short}
        items={into.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${c.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
        cols={4}
      />
      {/* 16 do dont */}
      <S.DoDont dos={I.DOS} donts={I.DONTS} />
      {/* 17 faq */}
      <S.FAQ title={`Car transport in ${c.short}:`} hl="questions" items={faqs} />
      {/* 18 other cities */}
      <S.CityGrid kicker="Other cities" title="We also" hl="pick up from" exclude={c.slug} />
      <S.SearchTerms terms={[`car transport service in ${c.short}`, `car shifting service in ${c.short}`, `car carrier service ${c.short}`, `car relocation ${c.short}`, `car logistics ${c.short}`, `door to door car transport ${c.short}`, `car transport near me ${c.short}`, ...(ALT_NAMES[c.short] || []).slice(0, 2).map((a) => `car transport ${a}`)]} />
      {/* 19 */}
      <S.CtaQuote title={`Moving from ${c.short}? Get your price.`} form={{ defaultFrom: c.short, source: `city-${c.slug}-cta` }} />
    </>
  );
}
