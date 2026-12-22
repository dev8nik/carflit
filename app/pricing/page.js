import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";
import { POPULAR, inr } from "@/lib/routes";
import Calculator from "@/components/Calculator";
import { PRICING_BLOCKS } from "@/lib/guide";
import { RATE_CARD } from "@/lib/site";

export const metadata = pageMeta({
  title: "Car Transport Charges in India: Price Guide",
  description: "Indicative car transport charges in India by distance and car type, what changes the price, and what’s included in a CarFlit quote. Try the cost calculator.",
  path: "/pricing",
});

export default function Pricing() {
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[["/services", "Services"], [null, "Pricing"]]}
        kicker="Pricing guide"
        title="What it costs, and"
        hl="why"
        lead="Here are indicative prices by distance and what moves the number up or down. For your exact figure, use the form. It’s free and fixed once confirmed."
        bullets={["GST included", "Transit insurance included", "Doorstep pickup & delivery included"]}
        form={{ title: "Get My Exact Price", source: "pricing" }}
      />
      {/* 2 */}
      <S.PriceTable kicker="Price guide" title="Indicative" hl="price ranges" />
      <S.RateCard card={RATE_CARD} tint lead="Market-standard prices by distance and car type. Pick your column and row for a typical range." />
      <section className="sec sec--tint">
        <div className="wrap">
          <div className="shead shead--c"><span className="kicker">Free tool</span><h2><span className="shead__t">Calculate your <span className="hl">car transport cost</span></span></h2></div>
          <Calculator />
        </div>
      </section>
      {/* 3 */}
      <S.FactorMeter tint lead="Six things decide your quote. Here’s how much each one moves it." items={I.PRICE_FACTORS} />
      <S.Tiles
        kicker="What changes it"
        title="Six things that set"
        hl="your price"
        cols={3}
        items={[
          { icon: "route", title: "Distance & route", text: "Main highway routes cost less per km than routes that need a hub change or a hill road." },
          { icon: "car", title: "Vehicle size", text: "An SUV takes up more of the deck than a hatchback. A luxury car may need an enclosed deck." },
          { icon: "truck", title: "Carrier type", text: "Enclosed carriers and single-vehicle trucks cost more than a shared open carrier." },
          { icon: "calendar", title: "Date & season", text: "Festive weeks and month-ends are busier. If you can move your dates, you can usually save." },
          { icon: "shield", title: "Declared value", text: "Higher declared values mean higher insurance cover, and the premium goes up a little." },
          { icon: "pin", title: "Pickup access", text: "Doorstep is always included. Very remote pickups may need a feeder trip." },
        ]}
      />
      {/* 4 */}
      <S.CompareTable
        kicker="Read the fine print"
        title="Our quote vs. a"
        hl="‘cheap’ quote"
        cols={["CarFlit quote", "Typical low quote"]}
        rows={[
          ["GST", "Included", "Added later"],
          ["Transit insurance", "Included", "Extra or ‘optional’"],
          ["Doorstep pickup", true, "Bring it to the depot"],
          ["Loading & strapping", true, "Extra"],
          ["Photo inspection report", true, false],
          ["Price changes after booking", "Never", "Often"],
        ]}
      />
      {/* 5 */}
      <S.VsCards a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead="Price against protection. More dots = better on that point." />
      <S.OptionCards kicker="Carrier types" title="How carrier choice" hl="affects price" items={C.CARRIERS} />
      {/* 6 */}
      <S.Myths
        title="Pricing"
        hl="myths"
        items={[
          ["Price per km is the same everywhere.", "Busy routes like Mumbai–Bengaluru are cheaper per km than quieter routes, because carriers fill up faster."],
          ["Advance payment means it’s a scam.", "A small booking amount is normal. Paying everything upfront before pickup isn’t. We collect the balance on delivery."],
          ["Insurance is a waste on short routes.", "Most incidents happen during loading and unloading, not on long highway stretches. Short routes need cover too."],
          ["The lowest quote saves money.", "Only if it stays the lowest. Compare the all-in total, not the headline number."],
        ]}
      />
      {/* 7 */}
      <S.BarChart tint kicker="Transit time" title="What you get for" hl="the distance" items={I.TRANSIT_BARS} note="Indicative. Your quote gives your exact delivery window." />
      <S.NumberedTips
        kicker="Save a little"
        title="Ways to bring the"
        hl="price down"
        items={[
          ["Be flexible by a few days", "A two-to-three-day window lets us put your vehicle on a carrier that’s already going."],
          ["Avoid festive peaks", "The weeks around Diwali and Puja and month-ends are the busiest."],
          ["Book two cars together", "Two cars on one booking cost less than two separate ones."],
          ["Choose open carrier", "For most everyday vehicles it’s perfectly safe, and the cheapest option."],
          ["Book 7–10 days ahead", "Last-minute bookings may need express dispatch."],
          ["Share accurate details", "The right model and pickup access mean the quote doesn’t change later."],
        ]}
      />
      {/* 8 */}
      <S.Seasons items={C.SEASONS} />
      {/* 9 */}
      <S.StatCards kicker="Price promise" title="No surprises on" hl="delivery day" items={I.KEY_FACTS} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 10 */}
      <S.LinkGrid kicker="Popular routes" title="Charges on" hl="popular routes" items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))} cols={4} />
      <p className="ig-note" style={{ marginTop: -40, marginBottom: 40 }}><a href="/car-transport-routes" className="hl">See all car transport routes →</a></p>
      {/* 11 */}
      <S.Checklist
        kicker="Included"
        title="What every quote"
        hl="includes"
        note="If any of these are missing from a quote you’ve been given, ask why."
        items={["Doorstep pickup", "Photo inspection at pickup", "Loading, strapping & packing", "Carrier transport", "Goods-in-transit insurance", "GST", "Doorstep delivery", "Delivery inspection"]}
      />
      {/* 12 */}
      <S.WhyQuote title="Your exact price," hl="in a minute" lead="Fill in four fields and we’ll call you with a fixed figure." points={C.WHY_POINTS} cta={false} form={{ source: "pricing-why" }} />
      {/* 13 */}
      <S.Glossary tint kicker="Pricing terms" title="What’s in" hl="a quote" items={I.PRICE_GLOSSARY} />
      <S.CityGrid />
      {/* 14 */}
      <S.Prose kicker="Pricing explained" title="Understanding car transport" hl="charges" blocks={PRICING_BLOCKS} />
      <S.FAQ
        title="Pricing"
        hl="questions"
        items={[
          ["How do I pay?", "A small booking amount confirms your slot, and the balance is due at delivery after inspection. UPI, bank transfer and cards are accepted."],
          ["Will the price change after I book?", "No, as long as the vehicle, route and pickup details match what you told us. If you change them, we’ll re-quote before anything happens."],
          ["Is there a cancellation charge?", "Cancel more than 48 hours before pickup and your booking amount is refunded. Inside 48 hours, a small fee may apply. It’s written on your booking confirmation."],
          ["Do you give GST invoices?", "Yes. Every booking gets a GST invoice, which is useful for employer relocation claims."],
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title="Get your exact number" sub="These ranges are a guide. Your quote is the real figure, and it’s fixed." />
    </>
  );
}
