import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car Transport in 15 Indian Cities | Doorstep Pickup",
  description: "Doorstep car pickup and delivery in 21 Indian cities, from Delhi, Mumbai, Pune and Bengaluru to Kochi and Guwahati, plus every route between them.",
  path: "/cities",
});

export default function Cities() {
  const routes = CITIES.filter((_, i) => i % 2 === 0).map((c) => [c.short, c.routes[1][0], c.routes[1][1], c.routes[1][2]]);
  const regions = ["North", "West", "South", "East", "Central", "Northeast"];
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "Cities"]]}
        kicker="Coverage"
        title="21 cities,"
        hl="and the roads between them"
        lead="Doorstep pickup and delivery in these cities, plus towns along the main highway routes that connect them."
        bullets={["Doorstep pickup included", "Intercity routes in every direction", "Local crews who know the lanes"]}
        form={{ source: "cities" }}
      />
      {/* 2 */}
      <S.CityGrid kicker="Pick your city" title="Where we" hl="pick up" />
      {/* 3 */}
      <S.Tiles
        kicker="By region"
        title="How our network is"
        hl="laid out"
        cols={3}
        style="tint"
        items={regions.map((r) => ({
          icon: "pin",
          title: r,
          text: CITIES.filter((c) => c.region === r).map((c) => c.short).join(" · "),
        }))}
      />
      {/* 4 */}
      <S.IndiaRoutes title="Our routes on" hl="the map" lead="Orange dots are major hubs; green dots are destinations we run to regularly." hubs={I.NATIONAL_HUBS} />
      <S.RouteBoard routes={routes} />
      {/* 5 */}
      <S.Tiles
        kicker="City pickups"
        title="How pickups work in"
        hl="big cities"
        items={[
          { icon: "clock", title: "Truck entry windows", text: "Many cities only let heavy trucks in at night, so we time loading around that." },
          { icon: "users", title: "Driver pickup", text: "Where a carrier can’t reach your gate, our driver brings your vehicle to the loading point." },
          { icon: "truck", title: "Flatbed feeder", text: "For narrow lanes or non-running vehicles, a single-vehicle flatbed does the first leg." },
          { icon: "pin", title: "Society & office pickups", text: "We coordinate with security and can pick up from your office parking too." },
        ]}
      />
      {/* 6 */}
      <S.StatCards tint kicker="Same standard everywhere" title="What every city" hl="gets" items={I.KEY_FACTS} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 7 */}
      <S.ProcessRoute kicker="Same everywhere" title="One process in" hl="every city" steps={C.PROCESS} />
      {/* 8 */}
      <S.FlowDiagram tint kicker="City to city" title="How a cross-country" hl="move runs" steps={I.JOURNEY} />
      <S.Seasons items={C.SEASONS} />
      {/* 9 */}
      <S.Chips kicker="Also on our routes" title="Towns we pass" hl="through" lead="We can often pick up or drop off along these routes. Ask with your quote." chips={Array.from(new Set(CITIES.flatMap((c) => c.routes.map((r) => r[0])))).filter((n) => !CITIES.some((c) => c.short === n))} />
      {/* 10 */}
      <S.PriceTable />
      {/* 11 */}
      <S.BarChart kicker="Transit time" title="Distance vs" hl="delivery time" items={I.TRANSIT_BARS} note="Indicative. Your quote gives your exact delivery window." />
      <S.CompareTable kicker="Worth comparing" title="Ship it or" hl="drive it?" {...C.COMPARE} />
      {/* 12 */}
      <S.Myths items={C.MYTHS} />
      {/* 13 */}
      <S.UseCases tint items={I.USE_CASES} />
      <S.WhyQuote title="Don’t see your city?" hl="Ask anyway." lead="If your town is on or near one of our routes, there’s a good chance we can help." points={C.WHY_POINTS} cta={false} form={{ source: "cities-why" }} />
      {/* 14 */}
      <S.FAQ
        title="Coverage"
        hl="questions"
        items={[
          ["Do you pick up from towns outside these 21 cities?", "Often, yes. If it’s on or near a route we run, a feeder trip brings the vehicle to the nearest hub. Ask with your quote."],
          ["Is doorstep pickup really included everywhere?", "Inside the city limits of all 21 cities, yes. Outside them, the feeder trip is shown separately in your quote."],
          ["Do you deliver to hill stations?", "Yes, including Shimla, Manali, Shillong and Darjeeling, subject to road conditions."],
          ...C.BASE_FAQ.slice(1, 2),
        ]}
      />
      {/* 15 */}
      <S.CtaQuote />
    </>
  );
}
