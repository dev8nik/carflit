import * as S from "@/components/sections";
import * as C from "@/lib/content";
import * as I from "@/lib/infographics";
import { pageMeta, faqLd } from "@/lib/seo";
import { POPULAR, inr } from "@/lib/routes";
import { PHASES } from "@/lib/guide";
import Calculator from "@/components/Calculator";
import { getPosts } from "@/lib/blog";

export const metadata = pageMeta({
  title: { absolute: "CarFlit | Car Transport & Car Shifting Services Across India" },
  description: "Door-to-door car transport across India: insured car carriers, photo inspection at both ends and a fixed all-in price. 21 cities, 350+ routes. Free quote.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <S.JsonLd data={faqLd(C.BASE_FAQ)} />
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
      <S.IndiaRoutes title="Car transport across" hl="India" lead="Doorstep pickup in 21 cities and regular routes between them." hubs={I.NATIONAL_HUBS} />
      <S.LinkGrid
        kicker="Popular routes"
        title="Most booked car transport"
        hl="routes"
        lead="Distance, transit time and charges for each route, plus a moving guide."
        items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
        cols={4}
      />
      <section className="sec sec--tint">
        <div className="wrap">
          <div className="shead shead--c"><span className="kicker">Free tool</span><h2><span className="shead__t">Car transport cost <span className="hl">calculator</span></span></h2><p className="lead">Distance, transit time and an instant estimate for any of our routes.</p></div>
          <Calculator compact />
          <p className="ig-note"><a href="/car-transport-cost-calculator" className="hl">Open the full calculator with the drive-vs-transport comparison →</a></p>
        </div>
      </section>
      <S.UseCases tint items={I.USE_CASES} />
      <S.PhaseChecklist title="Car shifting checklist:" hl="before, during & after" cols={PHASES} link={["/car-shifting-guide", "Read the complete car shifting guide"]} />
      <S.DoDont lead="Small things that make pickup day quick and protect you if there’s ever a claim." dos={I.DOS} donts={I.DONTS} />
      <S.CityGrid />
      <S.LinkGrid tint kicker="From the blog" title="Car shifting" hl="guides & tips" items={getPosts().slice(0, 3).map((p) => ({ href: `/blog/${p.slug}`, title: p.title, meta: `${p.category} · ${p.minutes} min read`, sub: "Read article" }))} />
      <S.Reviews items={C.REVIEWS} />
      <S.FAQ items={C.BASE_FAQ} />
      <S.CtaBand />
    </>
  );
}
