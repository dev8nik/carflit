import * as S from "@/components/sections";
import { CITIES } from "@/lib/cities";
import { routesFrom, POPULAR, inr, ROUTES } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import * as I from "@/lib/infographics";

export const metadata = pageMeta({
  title: `All Car Transport Routes in India: ${ROUTES.length} City-to-City Routes`,
  description: "Every CarFlit car transport route between 21 Indian cities, with distance, transit days and price. Pune, Mumbai, Delhi, Bengaluru, Chennai and more.",
  path: "/car-transport-routes",
});

export default function RoutesHub() {
  return (
    <>
      <S.PageHero
        crumbs={[["/car-transport", "Car Transport"], [null, "All routes"]]}
        kicker={`${ROUTES.length} routes · ${CITIES.length} cities`}
        title="Car transport routes"
        hl="across India"
        lead="Pick your route for distance, transit time, indicative charges and a guide to shifting your car between those two cities."
        bullets={["Door-to-door on every route", "Distances, days and prices up front", "Route-specific tips and FAQs"]}
        form={{ title: "Quote for any route", source: "routes-hub" }}
      />
      <S.LinkGrid
        kicker="Most popular"
        title="Popular car transport"
        hl="routes"
        items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
      />
      <S.IndiaRoutes tint title="Our network on" hl="the map" hubs={I.NATIONAL_HUBS} />
      {CITIES.map((c, i) => (
        <S.LinkGrid
          key={c.slug}
          id={`from-${c.slug}`}
          tint={i % 2 === 1}
          kicker={c.state}
          title="Car transport from"
          hl={c.short}
          items={routesFrom(c.slug).map((r) => ({ href: `/car-transport/${r.slug}`, title: `${c.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
          cols={4}
        />
      ))}
      <S.CtaQuote title="Can’t see your town?" sub="We also pick up and deliver in towns along these routes. Ask for a quote." form={{ source: "routes-hub-cta" }} />
    </>
  );
}
