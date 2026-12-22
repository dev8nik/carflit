import * as S from "@/components/sections";
import * as C from "@/lib/content";
import * as I from "@/lib/infographics";
import { pageMeta, faqLd } from "@/lib/seo";
import { SERVICE_FAQ } from "@/lib/guide";

export const metadata = pageMeta({
  title: "Car Transport FAQs: Cost, Time, Insurance, Documents & RTO",
  description: "Answers to the most asked car transport and car shifting questions in India: cost, transit time, insurance, documents, re-registration, EVs, luxury cars and more.",
  path: "/faqs",
});

const F1 = [
          ["Is GST included in the quote?", "Yes. The quote is the total, including GST and insurance."],
          ["When do I pay?", "A small booking amount confirms your slot, and the rest is paid at delivery after inspection."],
          ["Can I get a GST invoice for my company?", "Yes. Give us the company name and GSTIN when you book."],
          ["What if I cancel?", "Cancel more than 48 hours before pickup and your booking amount is refunded. Inside 48 hours, a small fee may apply."],
        ];
const F2 = [
          ["Can I ship a car with a loan on it?", "Yes. Moving it between cities doesn’t affect the loan. Some lenders like to be told. Check with yours."],
          ["What about modified or lowered cars?", "Tell us the ground clearance. Lowered cars go on an enclosed carrier with ramp extensions."],
          ["Can you move a car that doesn’t run?", "Yes, as long as it rolls and steers. We’ll send a winch-equipped flatbed for pickup."],
          ["Do you move vintage cars?", "Yes, on enclosed carriers with a higher declared value. Ask for a vintage handling note with your quote."],
        ];
const F3 = [
          ["What does transit insurance cover?", "Damage to the vehicle during transit, up to its declared value, subject to the policy terms on your certificate."],
          ["What if I find damage on delivery?", "Note it on the delivery report before signing. Your coordinator raises the claim the same day, using both inspection reports."],
          ["Does my own vehicle insurance cover transport?", "Usually not when the vehicle is cargo on a truck. That’s why goods-in-transit cover is separate."],
          ["How long do claims take?", "Minor issues are often settled within days. Insurer-led claims depend on the insurer, but we handle the paperwork with you."],
        ];
const F4 = [
          ["Do I need the original RC?", "No. A clear photocopy is enough for transport. Keep the original with you."],
          ["What about re-registration in the new state?", "If you stay more than 12 months, generally yes. Your RTO handles that, and our documents help with proof of transport."],
          ["Is an NOC needed for transport?", "Not to transport the vehicle. An NOC is part of re-registration later, and that goes through the RTO."],
          ["Can I send a vehicle registered in someone else’s name?", "Yes, with an authorisation letter from the owner and their ID copy."],
        ];
const ALL = [...F1, ...F2, ...F3, ...F4];

export default function Faqs() {
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "FAQs"]]}
        kicker="FAQs"
        title="Questions,"
        hl="answered straight"
        lead="These are the questions people ask us most, grouped so you can find yours quickly. Still stuck? Ask it with your quote."
        form={{ source: "faqs" }}
      />
      {/* 2 */}
      <S.JsonLd data={faqLd([...C.BASE_FAQ, ...SERVICE_FAQ, ...ALL])} />
      <S.FAQ kicker="The basics" title="Getting" hl="started" tint={false} items={C.BASE_FAQ} />
      <S.FAQ kicker="Services" title="Car transport" hl="services" lead="Door-to-door, luxury, EV, multi-car, dealer pickups and more." items={SERVICE_FAQ.slice(0, 9)} />
      <S.FAQ kicker="On the day" title="Pickup, tracking" hl="& delivery" tint={false} items={SERVICE_FAQ.slice(9)} />
      {/* 3 */}
      <S.FAQ
        kicker="Money"
        title="Pricing &"
        hl="payment"
        items={F1}
      />
      {/* 4 */}
      <S.FAQ
        kicker="Cars"
        title="Car"
        hl="transport"
        tint={false}
        items={F2}
      />
      {/* 6 */}
      <S.FAQ
        kicker="Safety"
        title="Insurance &"
        hl="damage"
        tint={false}
        items={F3}
      />
      {/* 7 */}
      <S.FAQ
        kicker="Paperwork"
        title="Documents &"
        hl="rules"
        items={F4}
      />
      {/* 8 */}
      <S.Glossary tint items={I.GLOSSARY} />
      <S.Tiles kicker="Checklist" title="Documents to" hl="keep ready" items={C.DOCS_NEEDED} />
      {/* 9 */}
      <S.DoDont dos={I.DOS} donts={I.DONTS} />
      <S.Myths items={C.MYTHS} />
      {/* 10 */}
      <S.VsCards tint a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead="One of the most common questions, as a picture. More dots = better." />
      <S.PullNote text="If an answer sounds too good to be true, ask a second question. We’d rather you did that with us too." />
      {/* 11 */}
      <S.FactorMeter lead="The other most common question: why does my price differ from my friend’s?" items={I.PRICE_FACTORS} />
      <S.ProcessRoute kicker="Recap" title="How it all" hl="fits together" steps={C.PROCESS} />
      {/* 12 */}
      <S.CarInspection tint lead="What gets photographed and checked, at both ends." points={I.INSPECTION_POINTS} />
      <S.Seasons items={C.SEASONS} />
      {/* 13 */}
      <S.StatCards kicker="Quick facts" title="Short answers in" hl="numbers" items={I.PROMISE_FACTS} />
      <S.CityGrid />
      {/* 14 */}
      <S.WhyQuote title="Ask your question" hl="with a quote" lead="Get a free quote and ask anything on the call." points={C.WHY_POINTS} cta={false} form={{ source: "faqs-why" }} />
      {/* 15 */}
      <S.CtaQuote />
    </>
  );
}
