import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact CarFlit: Get a Free Car Transport Quote",
  description: "Tell us your car and route and we’ll call back with a fixed, all-inclusive car transport price. No obligation.",
  path: "/contact-us",
});

export default function Contact() {
  const routes = CITIES.slice(8, 15).map((c) => [c.short, c.routes[0][0], c.routes[0][1], c.routes[0][2]]);
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "Contact"]]}
        kicker="Contact us"
        title="Tell us where it’s going."
        hl="We’ll handle the rest."
        lead="The fastest way to reach us is the form. It goes straight to the team that does the pricing, so you’re not waiting to be passed along."
        bullets={["Callback within working hours", "Fixed price on the first call", "No obligation to book"]}
        form={{ title: "Request a Callback", source: "contact" }}
        note="Tip: add your moving date. It helps us give you a firmer price."
      />
      {/* 2 */}
      <S.Office site={SITE} />
      <S.FlowDiagram tint kicker="After you hit send" title="What happens" hl="next" steps={I.AFTER_SUBMIT} />
      <S.Timeline
        kicker="After you submit"
        title="What happens"
        hl="next"
        items={[
          { time: "Instantly", title: "You get a reference number", text: "It’s shown on screen. Keep it handy for the call." },
          { time: "Same day", title: "We call you back", text: "A coordinator checks the details and gives you a fixed price and dates." },
          { time: "Your call", title: "You decide", text: "No pressure and no follow-up spam. If you’d like to book, we confirm it there and then." },
          { time: "After booking", title: "Paperwork arrives", text: "Consignment note, insurance certificate and your coordinator’s details." },
        ]}
      />
      {/* 3 */}
      <S.Tiles kicker="Have these ready" title="Speeds up" hl="the call" items={C.DOCS_NEEDED} style="tint" />
      {/* 4 */}
      <S.StatCards kicker="Our promise" title="What you can" hl="count on" items={I.PROMISE_FACTS} />
      <S.NumberedTips
        kicker="Better quotes"
        title="How to get the most"
        hl="accurate price"
        items={[
          ["Exact model & variant", "A ‘Creta’ and a ‘Creta with roof rails’ can need different decks."],
          ["Pickup & drop localities", "The area, not just the city, helps us plan the doorstep leg."],
          ["Your date window", "A firm date or a flexible one? Flexible usually means cheaper."],
          ["Anything unusual", "Not running, lowered, modified, very new or very old. Tell us upfront."],
          ["One car or several", "Moving more than one car? Say so and you’ll get a combined price."],
          ["Declared value", "A rough market value helps us set the right insurance cover."],
        ]}
      />
      {/* 5 */}
      <S.WhyQuote title="Why people" hl="get in touch" lead="Most people reach out with one of these." points={C.WHY_POINTS} cta={false} form={{ source: "contact-why" }} />
      {/* 6 */}
      <S.Tiles
        kicker="How we can help"
        title="What are you"
        hl="getting in touch about?"
        items={[
          { icon: "rupee", title: "A new quote", text: "Use any form on this site. Every one of them reaches our pricing team." },
          { icon: "truck", title: "An existing booking", text: "Your coordinator’s details are on your booking confirmation. They’re the quickest person to ask." },
          { icon: "users", title: "Corporate relocation", text: "Moving staff? Mention ‘corporate’ in the form and we’ll set up an account." },
          { icon: "box", title: "Dealer & fleet moves", text: "Several vehicles at once? Tell us how many and the routes in the form." },
        ]}
      />
      {/* 7 */}
      <S.DayPlan tint kicker="Typical timeline" title="From booking to" hl="delivery" days={I.MOVE_WEEK} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 8 */}
      <S.ProcessRoute kicker="How it works" title="From form to" hl="handover" steps={C.PROCESS} />
      {/* 9 */}
      <S.CityGrid />
      {/* 10 */}
      <S.UseCases items={I.USE_CASES} />
      <S.RouteBoard routes={routes} />
      {/* 11 */}
      <S.Seasons items={C.SEASONS} />
      {/* 12 */}
      <S.Myths items={C.MYTHS} />
      {/* 13 */}
      <S.Glossary tint items={I.GLOSSARY} />
      <S.PullNote text="You should know your price, your date and your coordinator’s name before your vehicle moves a metre." />
      {/* 14 */}
      <S.FAQ
        title="Before you"
        hl="reach out"
        items={[
          ["How quickly will you call back?", "Usually the same working day. Requests sent late in the evening are called first thing the next morning."],
          ["Will I be spammed after I submit?", "No. Your number is only used to call you about this move."],
          ["Can I get the quote on WhatsApp?", "Yes. Ask on the call and we’ll send the written quote there."],
          ["Do I have to book after getting a quote?", "Not at all. The quote is free with no obligation."],
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title="Still deciding? Get the number first." />
    </>
  );
}
