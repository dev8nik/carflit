import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";

export default function Home() {
  const routes = CITIES.slice(0, 7).map((c) => [c.short, c.routes[0][0], c.routes[0][1], c.routes[0][2]]);
  return (
    <>
      <S.Hero />
      <S.HomeServices items={C.HOME_SERVICES} />
      <S.WhyBox points={C.HOME_WHY} />
      <S.HowSteps steps={C.HOW_STEPS} />
      <S.CtaQuote title="Get your free car transport quote" sub="Four details and a phone number. We’ll call you back with a fixed, all-in price." form={{ source: "home" }} />
      <S.OptionCards kicker="Carrier options" title="Choose how your" hl="car travels" items={C.CARRIERS} />
      <S.PriceTable />
      <S.RouteBoard routes={routes} lead="Some of the routes we run most often. Tap any of them for a price." />
      <S.CityGrid />
      <S.Reviews items={C.REVIEWS} />
      <S.FAQ items={C.BASE_FAQ} />
      <S.CtaBand />
    </>
  );
}
