import * as S from "@/components/sections";
import * as I from "@/lib/infographics";
import Calculator from "@/components/Calculator";
import { POPULAR, inr } from "@/lib/routes";
import { PRICE_BANDS } from "@/lib/site";
import { pageMeta, faqLd, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car Transport Cost Calculator & Distance Calculator (India)",
  description: "Calculate car transport charges, road distance and transit days between Indian cities, and compare shifting your car with driving it. Free estimate.",
  path: "/car-transport-cost-calculator",
});

const FAQS = [
  ["How is car transport cost calculated?", "Mainly by road distance, car size and carrier type (open or enclosed), then adjusted for season and your exact pickup point. The calculator uses the same factors to give an indicative range; your quote fixes the final price."],
  ["Is the calculator price final?", "No, it’s an estimate. Request a quote and we’ll confirm a fixed, all-inclusive price for your date and addresses."],
  ["Does the estimate include GST and insurance?", "Yes. The estimate includes doorstep pickup, transport, delivery, transit insurance and GST."],
  ["How accurate is the distance?", "It’s the approximate road distance between city centres. Your actual distance depends on the pickup and delivery addresses."],
  ["How is the driving cost worked out?", "From the distance, your car’s mileage and the fuel price you enter, plus tolls per km, one night’s stay for every 550 km or so, and food. Change the settings to match your car."],
  ["Why is an enclosed carrier more expensive?", "Enclosed carriers carry fewer cars and fully cover them from dust, rain and stone chips, so the cost per car is higher."],
];

export default function CalculatorPage() {
  return (
    <>
      <S.JsonLd data={[faqLd(FAQS), breadcrumbLd([[null, "Cost calculator"]]), {
        "@context": "https://schema.org", "@type": "WebApplication", name: "CarFlit car transport cost calculator", applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      }]} />
      <section className="phero phero--tool">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Cost calculator</nav>
          <span className="kicker">Free tool</span>
          <h1>Car Transport <span className="hl">Cost Calculator</span></h1>
          <p className="hero__lead">Pick two cities and your car to see the road distance, transit time and an estimated car shifting cost. Then compare it with driving the car yourself.</p>
          <Calculator />
        </div>
      </section>
      <S.FactorMeter lead="The calculator weighs the same six things we use when we quote." items={I.PRICE_FACTORS} />
      <S.BarChart tint kicker="Distance vs time" title="Transit time by" hl="distance" items={I.TRANSIT_BARS} note="Typical door-to-door times. Your quote gives your delivery window." />
      <S.Prose
        title="How to read your"
        hl="estimate"
        blocks={[
          { h: "What the estimate includes", list: ["**Doorstep pickup** from your home or office", "**Loading and transport** on a car carrier", "**Transit insurance** for the value you declare", "**Delivery** to your new address", "**GST**"] },
          { h: "Price bands at a glance", p: ["For a sedan on an open carrier, these are typical ranges:"], list: PRICE_BANDS.map((b) => `**${b.band}** (e.g. ${b.eg}): ${b.car}, ${b.days}`) },
          { h: "Ways to lower your cost", list: ["**Book early**: a week ahead gives more carrier options.", "**Avoid peak dates**: festive weeks and month-ends fill up fast.", "**Choose open carrier** for everyday cars.", "**Be flexible by a day** on pickup.", "**Move two cars together** for a combined price."], links: [["/pricing", "See the full pricing guide"]] },
        ]}
      />
      <S.LinkGrid
        tint
        kicker="Popular routes"
        title="Car transport costs on"
        hl="popular routes"
        items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))}
      />
      <S.FAQ kicker="Calculator FAQs" title="About the" hl="estimate" items={FAQS} />
      <S.CtaQuote title="Want the exact price?" sub="Four details and your number. We call back with a fixed, all-in quote." form={{ source: "calculator" }} />
    </>
  );
}
