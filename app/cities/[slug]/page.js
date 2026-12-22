import { notFound } from "next/navigation";
import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES, getCity } from "@/lib/cities";
import * as I from "@/lib/infographics";

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  return {
    title: `Car Transport in ${c.short}: Doorstep Car Shifting`,
    description: `Car shifting from ${c.name} to anywhere in India. Doorstep pickup in ${c.areas.slice(0, 3).join(", ")} and more. Get a free quote.`,
    alternates: { canonical: `/cities/${c.slug}` },
  };
}

export default async function CityPage({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  const routes = c.routes.map(([to, km, days]) => [c.short, to, km, days]);
  const nearest = [...c.routes].sort((a, b) => a[1] - b[1])[0];
  const farthest = [...c.routes].sort((a, b) => b[1] - a[1])[0];

  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[["/cities", "Cities"], [null, c.short]]}
        kicker={`${c.state} · ${c.region} India`}
        title={`Car Transport in`}
        hl={c.short}
        lead={`Moving out of or into ${c.name}? We pick up your car from your door and deliver it to any city in India, with an inspection at both ends.`}
        bullets={[c.blurb, `Popular: ${c.short} → ${c.routes[0][0]} in ${c.routes[0][2]} days`, "Insurance & GST included"]}
        form={{ title: `Quote from ${c.short}`, defaultFrom: c.short, source: `city-${c.slug}` }}
      />
      {/* 2 */}
      <S.FeatureStrip items={C.STRIP} />
      {/* 3 */}
      <S.SplitStory
        kicker={`Moving in ${c.short}`}
        title={`What’s different about`}
        hl={c.short}
        paras={[
          c.local,
          `From ${c.short}, our shortest regular run is to ${nearest[0]} (about ${nearest[1].toLocaleString("en-IN")} km, ${nearest[2]} days). The longest is to ${farthest[0]} (about ${farthest[1].toLocaleString("en-IN")} km, ${farthest[2]} days). Every quote comes with a delivery window in writing.`,
        ]}
        noteTitle="Seasonal note"
        note={c.season}
      />
      {/* 4 */}
      <S.StatCards kicker={`${c.short} at a glance`} title="Car transport from" hl={c.short} items={I.CITY_FACTS(c)} />
      <S.RouteBoard kicker={`From ${c.short}`} title="Routes we run" hl={`from ${c.short}`} routes={routes} lead="Distances are approximate road kilometres, and transit times are typical. Tap a route for a fixed price." />
      {/* 5 */}
      <S.IndiaRoutes tint kicker="Route map" title={`Where cars go from`} hl={c.short} lead={`Our regular routes out of ${c.short}. Need somewhere else? Ask for a quote.`} hubs={I.cityHub(c)} />
      <S.Chips kicker="Doorstep pickup" title={`Areas we cover in`} hl={c.short} lead={`These are just the areas we visit most. If you’re anywhere in ${c.name}, we’ll come to you.`} chips={c.areas} />
      {/* 6 */}
      <S.ProcessRoute
        kicker="How it works"
        title={`Moving a vehicle from`}
        hl={c.short}
        steps={[
          { title: "Quote", text: `Tell us your vehicle and where it’s going from ${c.short}. You’ll get a fixed price on the call.` },
          { title: "Doorstep inspection", text: `Our ${c.short} crew comes to your home or office and does a photo walk-around with you.` },
          { title: "Local yard", text: `Your vehicle goes to our ${c.short} loading point, where it’s checked again and loaded onto the carrier.` },
          { title: "On the highway", text: "Your coordinator sends you updates at every hub, plus an ETA for delivery day." },
          { title: "Handover", text: "Delivered to your new door, inspected and compared with the pickup photos." },
        ]}
      />
      {/* 7 */}
      <S.BarChart kicker="Distances" title={`Routes from ${c.short}`} hl="by distance" items={I.routeBars(c)} note="Approximate road distance. Transit days are indicative." />
      <S.PriceTable lead={`Indicative door-to-door prices for one vehicle from ${c.short}, with GST and transit insurance included. Your fixed quote depends on the exact route and date.`} />
      {/* 8 */}
      <S.OptionCards kicker="Carrier options" title={`Choose how it leaves`} hl={c.short} items={C.CARRIERS} />
      {/* 9 */}
      <S.Tiles kicker="What we carry" title="Hatchbacks, SUVs and" hl="everything in between" items={C.VEHICLE_TILES} style="tint" />
      {/* 10 */}
      <S.DayPlan tint kicker="Getting ready" title="Your prep" hl="countdown" days={I.PREP_DAYS} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 11 */}
      <S.CompareTable kicker="Worth comparing" title={`Driving out of ${c.short}`} hl="vs. shipping" {...C.COMPARE} />
      {/* 12 */}
      <S.Tiles kicker="Paperwork" title="What to keep" hl="ready" items={C.DOCS_NEEDED} />
      {/* 13 */}
      <S.DoDont dos={I.DOS} donts={I.DONTS} />
      <S.CityGrid kicker="Other cities" title="We also" hl="pick up from" exclude={c.slug} />
      {/* 14 */}
      <S.FAQ
        title={`${c.short} transport`}
        hl="questions"
        items={[
          [`How much does car transport from ${c.short} cost?`, `It depends on the destination. For example, ${c.short} to ${nearest[0]} sits in the shorter-distance band, and ${c.short} to ${farthest[0]} in the longest. Ask for a quote and you’ll get the exact, fixed figure.`],
          [`How long does it take from ${c.short} to ${c.routes[0][0]}?`, `Usually ${c.routes[0][2]} days from pickup. Your quote gives you the delivery window in writing.`],
          [`Do you pick up from all areas of ${c.name}?`, `Yes. Doorstep pickup is included anywhere inside the city limits, including ${c.areas.slice(0, 4).join(", ")} and more.`],
          [`Can you deliver a vehicle into ${c.short}?`, `Yes. We move vehicles into ${c.short} from all the cities we cover, with the same doorstep delivery and inspection.`],
          ...C.BASE_FAQ.slice(2, 4),
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title={`Moving from ${c.short}? Get your price.`} form={{ defaultFrom: c.short, source: `city-${c.slug}-cta` }} />
    </>
  );
}
