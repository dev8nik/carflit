import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";
import { POPULAR, inr } from "@/lib/routes";
import { PILLAR_BLOCKS } from "@/lib/guide";

export const metadata = pageMeta({
  title: "Door-to-Door Car Transport Service: Open & Enclosed Carriers",
  description: "Door-to-door car transport between Indian cities on open or enclosed carriers. Photo inspection, insurance and GST included. 210 routes. Free quote.",
  path: "/car-transport",
});

export default function CarTransport() {
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[["/services", "Services"], [null, "Car Transport"]]}
        kicker="Car transport"
        title="Your car, delivered"
        hl="without the drive."
        lead="Door-to-door car shifting between Indian cities, with an inspection at both ends, transit insurance and a fixed price."
        bullets={["Hatchbacks to luxury SUVs", "Open or enclosed carriers", "No extra km on your odometer"]}
        form={{ title: "Car Transport Quote", defaultVehicle: "Sedan", source: "car" }}
      />
      {/* 2 */}
      <S.FeatureStrip items={[["car", "All car types", "Hatch, sedan, SUV, EV"], ["camera", "Photo inspection", "Every panel, both ends"], ["shield", "Transit insurance", "Declared value cover"], ["truck", "Choice of carrier", "Open, enclosed, single"], ["clock", "Delivery window", "Agreed in writing"]]} />
      {/* 3 */}
      <S.SplitStory
        kicker="Why ship it"
        title="A 1,500 km drive costs more than"
        hl="fuel"
        paras={[
          "Add up diesel or petrol, tolls, a hotel night, food, and two or three days off work. Then add the wear on tyres, brakes and clutch, plus the risk of driving tired. For most long routes, shipping costs about the same or less.",
          "And your car arrives with the same odometer reading it left with, so the resale value stays where it was.",
        ]}
        noteTitle="Quick tip"
        note="Leave about a quarter tank. That’s enough to drive off the carrier and to the nearest pump, and it keeps the car lighter for loading."
      />
      {/* 4 */}
      <S.OptionCards kicker="Carrier options" title="Open, enclosed or" hl="just yours" items={C.CARRIERS} />
      {/* 5 */}
      <S.VsCards tint a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead="More dots = better on that point." />
      <S.Checklist
        kicker="Before pickup"
        title="Get your car"
        hl="ready to travel"
        lead="Ten minutes the night before saves a lot of back and forth on pickup day."
        note="Personal items in the boot aren’t covered by insurance and can cause trouble at checkposts. Please empty it."
        items={["Wash the car so marks are easy to see", "Remove dashcams, phone holders & air fresheners", "Empty the boot and glovebox", "Fold mirrors and lower the antenna", "Note your odometer reading", "Fuel at about a quarter tank", "Check tyre pressure and battery", "Keep one key and the RC copy ready"]}
      />
      {/* 6 */}
      <S.CarInspection lead="Eight points recorded with photos before your car moves, and checked again at delivery." points={I.INSPECTION_POINTS} />
      <S.ProcessRoute
        kicker="How it works"
        title="How your car"
        hl="travels"
        steps={[
          { title: "Quote", text: "Tell us the model, both cities and a date. You’ll get a fixed price on the call." },
          { title: "Inspection", text: "A photo walk-around at your door, with existing scratches circled and signed off by you." },
          { title: "Loading", text: "Driven up the ramp, then wheel-strapped at four points with the handbrake on and the car in gear." },
          { title: "Transit", text: "Your coordinator updates you at every hub. The strap check is repeated at each major stop." },
          { title: "Delivery", text: "Unloaded at your door, inspected again and checked against the pickup photos." },
        ]}
      />
      {/* 7 */}
      <S.Tiles kicker="Car types" title="From a Kwid to a" hl="Land Cruiser" items={C.VEHICLE_TILES.slice(0, 4)} style="tint" />
      {/* 8 */}
      <S.Layers tint kicker="Protection" title="Six layers between your car and" hl="the road" items={I.PROTECTION} />
      <S.PriceTable focus="car" title="Car transport" hl="price guide" />
      {/* 9 */}
      <S.Tiles kicker="Documents" title="What to keep" hl="handy" items={C.DOCS_NEEDED} />
      {/* 10 */}
      <S.DayPlan kicker="Getting ready" title="Your prep" hl="countdown" lead="A simple timeline so nothing is left to the last minute." days={I.PREP_DAYS} />
      <S.Myths items={C.MYTHS} />
      {/* 11 */}
      <S.PromiseBand items={C.PROMISES} />
      {/* 12 */}
      <S.BarChart tint kicker="Transit time" title="How long car transport" hl="takes" items={I.TRANSIT_BARS} note="Indicative. Your quote gives your exact delivery window." />
      <S.LinkGrid kicker="Popular routes" title="Popular car transport" hl="routes" items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))} cols={4} />
      <p className="ig-note" style={{ marginTop: -40, marginBottom: 40 }}><a href="/car-transport-routes" className="hl">See all 210 car transport routes →</a></p>
      {/* 13 */}
      <S.CityGrid title="Car pickup" hl="cities" />
      {/* 14 */}
      <S.Prose kicker="Car transport guide" title="Car transport in India:" hl="what to know" blocks={PILLAR_BLOCKS} />
      <S.FAQ
        title="Car transport"
        hl="questions"
        items={[
          ["Will my car be driven during transit?", "Only on and off the carrier, and over short distances to the loading point where a truck can’t reach your gate. Odometer readings are recorded at both ends."],
          ["Do you move cars with temporary registration?", "Yes, with the dealer invoice and temporary registration papers. Ask us when you request a quote and we’ll confirm which documents are needed for your route."],
          ["Can you transport an electric car?", "Yes. We carry EVs at a safe state of charge, usually 30–50%, and log the charging cable separately."],
          ["Do I need to re-register my car in the new state?", "If you’re staying more than 12 months, generally yes. That’s handled by the RTO, not by us, but we’ll give you the transport documents you’ll need for it."],
          ...C.BASE_FAQ.slice(2, 4),
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title="What will your car move cost?" form={{ defaultVehicle: "Sedan", source: "car-cta" }} />
    </>
  );
}
