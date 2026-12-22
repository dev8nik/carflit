import * as S from "@/components/sections";
import * as C from "@/lib/content";
import * as I from "@/lib/infographics";
import { CITIES } from "@/lib/cities";

export default function Home() {
  const routes = CITIES.slice(0, 7).map((c) => [c.short, c.routes[0][0], c.routes[0][1], c.routes[0][2]]);
  return (
    <>
      <S.Hero />
      <S.HomeServices items={C.HOME_SERVICES} />
      <S.WhyBox points={C.HOME_WHY} />
      <S.StatCards kicker="By the numbers" title="How we keep your car" hl="safe" items={I.KEY_FACTS} />
      <S.HowSteps steps={C.HOW_STEPS} />
      <S.FlowDiagram tint kicker="Your car’s journey" title="From your door to" hl="your new door" lead="Six stages, one coordinator, and photos at both ends." steps={I.JOURNEY} />
      <S.CtaQuote title="Get your free car transport quote" sub="Four details and a phone number. We’ll call you back with a fixed, all-in price." form={{ source: "home" }} />
      <S.Layers kicker="Protection" title="Six layers between your car and" hl="the road" lead="Every booking gets every layer. None of them is an add-on." items={I.PROTECTION} />
      <S.OptionCards kicker="Carrier options" title="Choose how your" hl="car travels" items={C.CARRIERS} />
      <S.VsCards a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead="A quick visual guide. More dots = better on that point." />
      <S.PriceTable />
      <S.FactorMeter lead="Six things decide your quote. Here’s how much each one matters." items={I.PRICE_FACTORS} />
      <S.BarChart tint kicker="Transit time" title="How long it" hl="takes" lead="Typical door-to-door time by distance." items={I.TRANSIT_BARS} note="Indicative. Your quote gives your exact delivery window." />
      <S.IndiaRoutes title="Car transport across" hl="India" lead="Doorstep pickup in 15 cities and regular routes between them." hubs={I.NATIONAL_HUBS} />
      <S.RouteBoard routes={routes} lead="Some of the routes we run most often. Tap any of them for a price." />
      <S.UseCases tint items={I.USE_CASES} />
      <S.DoDont lead="Small things that make pickup day quick and protect you if there’s ever a claim." dos={I.DOS} donts={I.DONTS} />
      <S.CityGrid />
      <S.Reviews items={C.REVIEWS} />
      <S.FAQ items={C.BASE_FAQ} />
      <S.CtaBand />
    </>
  );
}
