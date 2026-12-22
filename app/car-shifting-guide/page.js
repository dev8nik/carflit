import * as S from "@/components/sections";
import * as I from "@/lib/infographics";
import { PHASES, DOCUMENTS, GUIDE_BLOCKS } from "@/lib/guide";
import { pageMeta, faqLd, howToLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car Shifting Guide & Checklist (Before, During, After)",
  description: "Shifting your car to another city? Checklist for before, during and after transport, documents, delivery inspection, RTO re-registration and BH series.",
  path: "/car-shifting-guide",
});

const FAQS = [
  ["What should I do before shifting my car to another city?", "Book a week ahead, keep copies of your RC, insurance, PUC and ID, wash the car and take dated photos, remove personal items, leave about a quarter tank of fuel, and note the odometer reading."],
  ["What documents are needed for car transport in India?", "A copy of the RC, valid insurance, a valid PUC certificate and the owner’s photo ID. An authorisation letter is needed if someone else hands over or receives the car."],
  ["How do I check my car after delivery?", "Inspect it in good light, compare every panel with the pickup report and your photos, check warning lights, odometer and fuel, and note any new damage on the delivery receipt before signing."],
  ["Do I need to re-register my car in a new state?", "Only if you keep it there for more than 12 months (Section 47, Motor Vehicles Act). You’ll need an NOC from your current RTO, road tax payment in the new state, and then a refund claim in the old state."],
  ["What is a BH-series number plate?", "A Bharat-series registration that lets eligible owners move between states without re-registering. It’s open to defence and government employees, PSU staff, and employees of private companies with offices in four or more states or UTs."],
  ["Should I leave fuel in the car?", "About a quarter tank is enough to drive on and off the carrier and reach a fuel station. A full tank only adds weight."],
  ["Can I keep my belongings in the car?", "It’s best not to. Personal items aren’t covered by transit insurance and loose items can cause damage."],
  ["What if my car is damaged in transit?", "Note it on the delivery receipt before signing, photograph it, tell your coordinator the same day and keep all your paperwork. The claim is made under the transit insurance."],
];

export default function GuidePage() {
  return (
    <>
      <S.JsonLd data={[faqLd(FAQS), howToLd({ name: "How to shift your car to another city", steps: PHASES.map((p) => ({ title: p.title, text: p.items.join(". ") })) })]} />
      <S.PageHero
        crumbs={[[null, "Car shifting guide"]]}
        kicker="Guide · Checklist"
        title="The complete"
        hl="car shifting guide"
        lead="Everything to take care of when you move your car to another city: what to do before, during and after transport, the documents you need, how to check your car at delivery and the RTO rules for a new state."
        bullets={["Printable before / during / after checklist", "Documents & RTO re-registration explained", "Delivery inspection and damage claims"]}
        form={{ title: "Ready to book?", source: "guide" }}
      />
      <S.PhaseChecklist title="Car shifting checklist:" hl="before, during & after" lead="Keep this handy from booking day to delivery day." cols={PHASES} />
      <S.DayPlan tint kicker="Countdown" title="Your prep" hl="timeline" days={I.PREP_DAYS} />
      <S.Tiles kicker="Paperwork" title="Documents you’ll" hl="need" items={DOCUMENTS} cols={3} />
      <S.Prose kicker="In depth" title="Step-by-step" hl="guide" blocks={GUIDE_BLOCKS} tint />
      <S.CarInspection lead="Use these eight points when you check your car at pickup and delivery." points={I.INSPECTION_POINTS} />
      <S.DoDont tint dos={I.DOS} donts={I.DONTS} />
      <S.Layers kicker="Protection" title="How we protect your car" hl="in transit" items={I.PROTECTION} />
      <S.Glossary tint items={I.GLOSSARY} />
      <S.FAQ kicker="Guide FAQs" title="Car shifting" hl="questions" items={FAQS} />
      <S.CtaQuote title="Done reading? Get your quote" sub="Four details and your number. We call back with a fixed price." form={{ source: "guide-cta" }} />
    </>
  );
}
