import * as S from "@/components/sections";
import * as C from "@/lib/content";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "About CarFlit: Car-Only Transport Company in India",
  description: "CarFlit only moves cars. How we work, the standards we never cut corners on, and who handles your car from pickup to delivery.",
  path: "/about-us",
});

export default function About() {
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "About Us"]]}
        kicker="About us"
        title="We only move"
        hl="cars."
        lead="No furniture, no parcels, no ‘full house shifting’. Just cars, which is why we can afford to be fussy about them."
        bullets={["Vehicle-only carriers and crews", "Photo inspection at both ends", "One coordinator per booking"]}
        form={{ title: "Get a Free Quote", source: "about" }}
      />
      {/* 2 */}
      <S.SplitStory
        kicker="Why we started"
        title="Most vehicle damage happens in the"
        hl="first and last 50 metres"
        paras={[
          "It isn’t the highway that scratches cars. It’s a rushed loading ramp, a strap pulled across a bumper, or a car squeezed onto a deck without enough clearance. We saw it often enough to build a company around the boring parts: loading, securing and checking.",
          "So we kept our scope narrow on purpose. Our crews load vehicles every day, our carriers are fitted for cars, and our checklists were written by people who have unloaded thousands of them.",
          "That focus is what lets us give you a fixed price and a written inspection, and stand behind both.",
        ]}
        note="A strap goes through the wheel, never over the body. If you ever see a strap touching paint, stop the loading and call your coordinator. You’re allowed to."
      />
      {/* 3 */}
      <S.StatCards kicker="At a glance" title="CarFlit" hl="in numbers" items={I.KEY_FACTS} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 4 */}
      <S.Tiles
        kicker="How we work"
        title="Four rules we"
        hl="don’t bend"
        cols={4}
        items={[
          { icon: "rupee", title: "The quote is the bill", text: "GST, insurance and doorstep service are already in it. There’s nothing to ‘settle’ on delivery day." },
          { icon: "camera", title: "Photos or it didn’t happen", text: "Every panel is photographed at pickup. No photos means no loading." },
          { icon: "headset", title: "A name, not a ticket", text: "You get one coordinator for the whole move, not a call centre that starts from scratch each time." },
          { icon: "clock", title: "Bad news early", text: "If a date is going to slip, you hear it from us before dispatch, not from a tracking page." },
        ]}
      />
      {/* 5 */}
      <S.Timeline
        kicker="Behind the scenes"
        title="A normal day at"
        hl="our yard"
        items={[
          { time: "6:30 am", title: "Pickup runs leave", text: "Drivers and flatbeds head out before city traffic builds, with the day’s inspection sheets already loaded on their phones." },
          { time: "10:00 am", title: "Yard check-in", text: "Each vehicle is checked again against its pickup photos before it goes anywhere near a carrier." },
          { time: "1:00 pm", title: "Load planning", text: "Heavier cars go low and forward, and anything low-slung goes on the ramp deck." },
          { time: "5:00 pm", title: "Strap check & sign-off", text: "A second person walks the carrier and tugs every strap before the supervisor signs the load sheet." },
          { time: "9:00 pm", title: "Dispatch", text: "Carriers leave during the night entry window. Customers get a dispatch message with the expected arrival date." },
        ]}
      />
      {/* 6 */}
      <S.Tiles
        kicker="Who you’ll meet"
        title="The people behind"
        hl="your booking"
        cols={4}
        style="tint"
        items={[
          { icon: "headset", title: "Your coordinator", text: "Takes your booking, sends you updates and is the one person you call about anything." },
          { icon: "camera", title: "Pickup inspector", text: "Does the photo walk-around with you and makes sure the report matches what you both see." },
          { icon: "wrench", title: "Loading crew", text: "Trained on ramps, straps and cradles. They load vehicles every day and nothing else." },
          { icon: "truck", title: "Carrier driver", text: "Experienced with long-distance car carriers, and checks the load at every major stop." },
        ]}
      />
      {/* 7 */}
      <S.Layers tint kicker="How we protect cars" title="Six layers of" hl="care" lead="We built our process around one question: what could go wrong, and how do we stop it?" items={I.PROTECTION} />
      <S.PullNote text="We’d rather lose a booking by quoting honestly than win it with a price that grows on delivery day." />
      {/* 8 */}
      <S.WhyQuote title="Why people choose" hl="CarFlit" lead="Moving a vehicle shouldn’t feel like a gamble." points={C.WHY_POINTS} form={{ source: "about-why" }} />
      {/* 9 */}
      <S.UseCases items={I.USE_CASES} />
      <S.NumberedTips
        kicker="Things we won’t do"
        title="What you won’t"
        hl="see from us"
        items={[
          ["Hidden loading charges", "No ‘ramp fee’, ‘society entry fee’ or ‘fuel surcharge’ added on the day."],
          ["Straps over the body", "Straps go through the wheels only. They never touch your paint."],
          ["Personal goods in cars", "We won’t load cars packed with household items. They aren’t insured and can cause trouble at checkposts."],
          ["Skipping the inspection", "Not even when you’re in a hurry. It takes 15 minutes and it protects both of us."],
          ["Changing the carrier quietly", "If we need to reroute or change the vehicle, you’ll hear about it first."],
          ["Leaving you to chase", "You shouldn’t have to call to find out where your vehicle is. We update you at every hub."],
        ]}
      />
      {/* 10 */}
      <S.CompareTable kicker="Side by side" title="How we compare" hl="with the alternatives" {...C.COMPARE} />
      {/* 11 */}
      <S.Tiles kicker="Paperwork" title="What you get" hl="in writing" items={C.DOCS_YOU_GET} style="tint" />
      {/* 12 */}
      <S.ProcessRoute kicker="The short version" title="How a move" hl="works" steps={C.PROCESS} />
      {/* 13 */}
      <S.IndiaRoutes tint title="Where we" hl="operate" lead="Doorstep pickup in 21 cities, with regular routes connecting north, south, east and west." hubs={I.NATIONAL_HUBS} />
      <S.Office site={SITE} tint title="Where we’re" hl="based" />
      <S.CityGrid />
      {/* 14 */}
      <S.Glossary items={I.GLOSSARY} />
      <S.FAQ
        title="About"
        hl="the company"
        tint={false}
        items={[
          ["Do you own your carriers?", "We run our own pickup crews and yard, and work with a vetted group of long-distance carrier operators who follow our loading and inspection rules. Your coordinator tells you exactly which carrier your vehicle is on."],
          ["Do you move household goods too?", "No. We only move cars, and that’s on purpose. If you also need household shifting, we’re happy to plan dates around your packers."],
          ["Is CarFlit a registered company?", "Yes. Our GST and company details are printed on every consignment note and invoice."],
          ["Do you work with dealers and companies?", "Yes. We move vehicles for dealerships, rental fleets and employee relocations. Mention it when you request a quote and we’ll set up a business account."],
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title="Ready when you are" />
    </>
  );
}
