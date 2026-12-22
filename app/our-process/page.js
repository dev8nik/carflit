import * as S from "@/components/sections";
import * as C from "@/lib/content";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car Transport Process: How We Shift Your Car",
  description: "From quote to handover: inspection, loading, transit and delivery. Exactly what happens to your car, who handles it and what you get in writing.",
  path: "/our-process",
});

export default function Process() {
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "Our Process"]]}
        kicker="Our process"
        title="Here’s exactly what"
        hl="happens to your vehicle"
        lead="No mystery between ‘picked up’ and ‘delivered’. Here’s every step, who does it, and what you get in writing."
        form={{ source: "process" }}
        note="Most customers read this page twice: once before booking and once the night before pickup."
      />
      {/* 2 */}
      <S.ProcessRoute kicker="Overview" title="Five steps," hl="one coordinator" steps={C.PROCESS} />
      {/* 3 */}
      <S.FlowDiagram tint kicker="At a glance" title="The journey in" hl="six stages" steps={I.JOURNEY} />
      <S.Timeline
        kicker="Day by day"
        title="A typical"
        hl="Mumbai → Bengaluru move"
        lead="About 985 km. Here’s how the week usually goes."
        items={[
          { time: "Day 0", title: "You request a quote", text: "We call back the same working day with a fixed price and the available pickup dates." },
          { time: "Day 1", title: "Booking confirmed", text: "You get the consignment note, insurance certificate and your coordinator’s name." },
          { time: "Day 2", title: "Pickup & inspection", text: "Photo inspection at your building gate, then a short drive to our yard." },
          { time: "Day 2", title: "Loaded & dispatched", text: "Strapped, double-checked and dispatched that night. You get a dispatch message." },
          { time: "Day 3–4", title: "On the highway", text: "You get updates at the Kolhapur and Hubballi hubs, with an ETA for delivery day." },
          { time: "Day 5", title: "Delivered", text: "Unloaded at your new address, inspected again and handed over with the key." },
        ]}
      />
      {/* 4 */}
      <S.CarInspection lead="Eight points photographed at pickup and checked again at delivery." points={I.INSPECTION_POINTS} />
      <S.Checklist
        kicker="Inspection"
        title="What we check at"
        hl="pickup"
        lead="The same list is used at delivery. That’s what makes the comparison fair."
        note="You sign the report only after you’ve read it. Take your time."
        items={["Every body panel photographed", "Existing scratches and dents circled", "Windscreen & glass condition", "Tyres & alloys", "Odometer reading & fuel level", "Lights and electrical check", "Accessories listed (mats, tools, spare)", "Keys handed over: how many"]}
      />
      {/* 5 */}
      <S.Tiles
        kicker="Securing"
        title="How vehicles are"
        hl="held in place"
        style="tint"
        items={[
          { icon: "car", title: "Cars: wheel straps", text: "Four-point straps over the tyres, never over the body. Handbrake on, car in gear." },
          { icon: "key", title: "Handbrake & gear", text: "Handbrake on, car left in gear (or Park), and the key logged with the load sheet." },
          { icon: "box", title: "Wheel chocks", text: "Rubber chocks in front of and behind each wheel so nothing can roll." },
          { icon: "check", title: "Second-person check", text: "Someone who didn’t do the strapping checks every strap before departure." },
        ]}
      />
      {/* 6 */}
      <S.Tiles kicker="Paperwork" title="What you get" hl="in writing" items={C.DOCS_YOU_GET} />
      {/* 7 */}
      <S.Tiles kicker="From you" title="What we" hl="need" items={C.DOCS_NEEDED} style="tint" />
      {/* 8 */}
      <S.Layers tint kicker="Protection" title="Six layers of" hl="protection" items={I.PROTECTION} />
      <S.NumberedTips
        kicker="Before pickup"
        title="Six things to do"
        hl="the night before"
        items={[
          ["Wash it", "Marks are much easier to spot on a clean vehicle, and that protects you."],
          ["Empty it", "Clear out the boot and the glovebox. Personal items aren’t insured."],
          ["Photograph it", "Take your own photos as well as ours. Two sets are better than one."],
          ["Fuel check", "About a quarter tank is plenty. A full tank only adds weight."],
          ["Remove add-ons", "Dashcams, phone mounts, GPS units and anything loose."],
          ["Keep papers ready", "An RC copy, an insurance copy, your ID and one key."],
        ]}
      />
      {/* 9 */}
      <S.DayPlan kicker="Getting ready" title="Your prep" hl="countdown" days={I.PREP_DAYS} />
      <S.SplitStory
        kicker="If something goes wrong"
        title="How a damage claim"
        hl="works"
        paras={[
          "It’s rare, but it’s the reason we do two photo inspections. If the delivery inspection shows something that wasn’t in the pickup report, it goes on the delivery sheet right there, with photos, before you sign.",
          "Your coordinator then raises the claim the same day, using both reports. Minor issues are often settled directly. Larger ones go through the transit insurer, and we handle the paperwork with you.",
        ]}
        noteTitle="Important"
        note="Always note new damage on the delivery report before signing. A claim is much easier when it’s on the sheet."
      />
      {/* 10 */}
      <S.PromiseBand items={C.PROMISES} />
      {/* 11 */}
      <S.DoDont tint dos={I.DOS} donts={I.DONTS} />
      <S.Seasons items={C.SEASONS} />
      {/* 12 */}
      <S.Myths items={C.MYTHS} />
      {/* 13 */}
      <S.WhyQuote title="Seen enough?" hl="Get your price." lead="It takes about a minute and you’re under no obligation." points={C.WHY_POINTS} cta={false} form={{ source: "process-why" }} />
      {/* 14 */}
      <S.FAQ
        title="Process"
        hl="questions"
        items={[
          ["Can someone else hand over or receive the vehicle?", "Yes. Give us their name and number at booking. They’ll need to show ID and sign the inspection report."],
          ["Can I track the carrier live?", "You’ll get updates at every hub and an ETA from your coordinator. Some carriers also share live GPS links, and your coordinator will tell you if yours does."],
          ...C.BASE_FAQ.slice(3),
        ]}
      />
      {/* 15 */}
      <S.CtaQuote />
    </>
  );
}
