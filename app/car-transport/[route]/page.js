import { notFound } from "next/navigation";
import * as S from "@/components/sections";
import * as I from "@/lib/infographics";
import { ROUTES, getRoute, routesFrom, routesTo, inr, ALT_NAMES } from "@/lib/routes";
import { routeMeta, routeIntro, routeCare, routeDays, routeRates, routeFaqs, routeTerms, haulType } from "@/lib/route-content";
import { PHASES, DOCUMENTS } from "@/lib/guide";
import { corridorFor } from "@/lib/corridors";
import { pageMeta, serviceLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return ROUTES.map((r) => ({ route: r.slug }));
}

export async function generateMetadata({ params }) {
  const { route } = await params;
  const r = getRoute(route);
  if (!r) return {};
  const m = routeMeta(r);
  return pageMeta({ title: m.title, description: m.description, path: `/car-transport/${r.slug}` });
}

export default async function RoutePage({ params }) {
  const { route } = await params;
  const r = getRoute(route);
  if (!r) notFound();
  const { from: f, to: t } = r;
  const path = `/car-transport/${r.slug}`;
  const faqs = routeFaqs(r);
  const reverse = getRoute(`${t.slug}-to-${f.slug}`);
  const moreFrom = routesFrom(f.slug).filter((x) => x.to.slug !== t.slug);
  const moreTo = routesTo(t.slug).filter((x) => x.from.slug !== f.slug).slice(0, 8);
  const intro = routeIntro(r);
  const tAlt = ALT_NAMES[t.short]?.length ? ` (${ALT_NAMES[t.short][0]})` : "";
  const cor = corridorFor(f.short, t.short);

  return (
    <>
      <S.JsonLd
        data={[
          serviceLd({ name: `Car transport from ${f.short} to ${t.short}`, description: routeMeta(r).description, path, areaServed: [f.short, t.short], offers: r.price }),
          faqLd(faqs),
        ]}
      />
      {/* 1 hero */}
      <S.PageHero
        crumbs={[["/car-transport", "Car Transport"], [`/cities/${f.slug}`, f.short], [null, `${f.short} to ${t.short}`]]}
        kicker={`${f.state} → ${t.state}`}
        title={`Car Transport from ${f.short} to`}
        hl={`${t.short}${tAlt}`}
        lead={intro[0]}
        bullets={[`~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days door to door`, `From ${inr(r.price.lo)} (sedan, open carrier)`, "Insurance, GST & doorstep pickup included"]}
        form={{ title: `${f.short} → ${t.short} quote`, defaultFrom: f.short, defaultTo: t.short, source: `route-${r.slug}` }}
      />
      {/* 2 snapshot */}
      <S.StatCards
        kicker="Route snapshot"
        title={`${f.short} to ${t.short}`}
        hl="at a glance"
        items={[
          { icon: "route", n: `${r.km.toLocaleString("en-IN")}`, label: "km by road (approx.)", note: haulType(r.km) === "long" ? "long-haul route" : haulType(r.km) === "short" ? "short route" : "medium route" },
          { icon: "clock", n: r.days.text, label: "days door to door", note: "typical transit" },
          { icon: "rupee", n: `${inr(r.price.lo)}+`, label: "sedan, open carrier", note: "all-inclusive, indicative" },
          { icon: "camera", n: "2", label: "photo inspections", note: `${f.short} & ${t.short}` },
        ]}
      />
      {/* 3 intro content */}
      <S.Prose
        toc={false}
        blocks={[
          {
            h: `Door-to-door car shifting service from ${f.short} to ${t.short}`,
            p: intro.slice(1),
            list: [
              `**Pickup anywhere in ${f.short}**: ${f.areas.slice(0, 5).join(", ")} and more.`,
              `**Delivery anywhere in ${t.short}**: ${t.areas.slice(0, 5).join(", ")} and more.`,
              "**Car-only carriers**: no furniture or parcels loaded around your car.",
              "**One coordinator** from booking to handover.",
            ],
            links: [[`/cities/${f.slug}`, `Car transport in ${f.short}`], [`/cities/${t.slug}`, `Car transport in ${t.short}`], ["/car-transport-cost-calculator", "Cost calculator"]],
          },
        ]}
      />
      {cor && (
        <S.Prose
          tint
          toc={false}
          blocks={[
            {
              h: `Road guide: ${f.short} to ${t.short}`,
              p: [`Carriers on this route take ${cor.road}, passing ${cor.via.join(", ")}.`, ...cor.notes],
              list: cor.watch.map((w) => `**Watch for:** ${w}`),
              tip: `Best time to move: ${cor.best}`,
            },
          ]}
        />
      )}
      {/* 4 map */}
      <S.IndiaRoutes
        tint={!cor}
        kicker="Route map"
        title={`${f.short} to ${t.short}`}
        hl="on the map"
        lead={`About ${r.km.toLocaleString("en-IN")} km by road. Your car travels on a carrier while you travel however suits you.`}
        hubs={[{ from: f.short, to: [t.short] }]}
      />
      {/* 5 rates */}
      <S.RatesTable
        title={`${f.short} to ${t.short} car transport`}
        hl="charges"
        lead="Indicative door-to-door prices by car type, including insurance and GST."
        rows={routeRates(r)}
        from={f.short}
        to={t.short}
        note="Indicative ranges. Your exact price depends on the car, date and pickup point, and is fixed in your quote."
      />
      {/* 6 things to take care of */}
      <S.Tiles kicker="Route guide" title={`Things to know before shifting your car to`} hl={t.short} items={routeCare(r)} cols={3} style="tint" />
      {/* 7 day plan */}
      <S.DayPlan kicker="Timeline" title={`Your ${f.short} → ${t.short}`} hl="car shifting timeline" days={routeDays(r)} />
      {/* 8 checklist */}
      <S.PhaseChecklist
        tint
        title="Before, during and after"
        hl="your car move"
        lead={`A checklist for shifting your car from ${f.short} to ${t.short}.`}
        cols={PHASES}
        link={["/car-shifting-guide", "Read the complete car shifting guide"]}
      />
      {/* 9 documents */}
      <S.Tiles kicker="Paperwork" title="Documents for" hl="car transport" items={DOCUMENTS} cols={3} />
      {/* 10 inspection */}
      <S.CarInspection tint lead={`Recorded with photos in ${f.short}, and checked again in ${t.short}.`} points={I.INSPECTION_POINTS} />
      {/* 11 open vs enclosed */}
      <S.VsCards a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead={`Which carrier suits your ${f.short} to ${t.short} move? More dots = better on that point.`} />
      {/* 12 faqs */}
      <S.FAQ kicker="Route FAQs" title={`${f.short} to ${t.short} car transport:`} hl="your questions" items={faqs} />
      {/* 13 internal links */}
      {reverse && (
        <S.LinkGrid
          kicker="Related routes"
          title={`More car transport from`}
          hl={f.short}
          items={moreFrom.map((x) => ({ href: `/car-transport/${x.slug}`, title: `${f.short} to ${x.to.short}`, meta: `~${x.km.toLocaleString("en-IN")} km · ${x.days.text} days`, sub: `from ${inr(x.price.lo)}` }))}
          cols={3}
        />
      )}
      <S.LinkGrid
        tint
        kicker={`Coming to ${t.short}?`}
        title="Car transport to"
        hl={t.short}
        items={[
          ...(reverse ? [{ href: `/car-transport/${reverse.slug}`, title: `${t.short} to ${f.short} (return)`, meta: `~${reverse.km.toLocaleString("en-IN")} km · ${reverse.days.text} days`, sub: `from ${inr(reverse.price.lo)}` }] : []),
          ...moreTo.map((x) => ({ href: `/car-transport/${x.slug}`, title: `${x.from.short} to ${t.short}`, meta: `~${x.km.toLocaleString("en-IN")} km · ${x.days.text} days`, sub: `from ${inr(x.price.lo)}` })),
        ]}
        cols={3}
      />
      {/* 14 search terms */}
      <S.SearchTerms terms={routeTerms(r)} />
      {/* 15 cta */}
      <S.CtaQuote title={`Get your ${f.short} to ${t.short} car transport quote`} sub="Car type, date and your number. We call back with a fixed, all-in price." form={{ defaultFrom: f.short, defaultTo: t.short, source: `route-${r.slug}-cta` }} />
    </>
  );
}
