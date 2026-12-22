import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";

export const metadata = {
  title: "Services: Car Transport, Enclosed Carriers & Doorstep Pickup",
  description: "Open, enclosed and single-vehicle carriers for cars across India. Doorstep pickup, transit insurance and a fixed price.",
};

export default function Services() {
  const routes = CITIES.slice(4, 11).map((c) => [c.short, c.routes[1][0], c.routes[1][1], c.routes[1][2]]);
  return (
    <>
      {/* 1 */}
      <S.PageHero
        crumbs={[[null, "Services"]]}
        kicker="Our services"
        title="Every way to move"
        hl="your car"
        lead="Pick the carrier that suits your vehicle, your route and how soon you need it there. Our quote compares the options for you."
        bullets={["Open, enclosed & single-vehicle carriers", "Doorstep pickup in 15 cities", "Insurance & GST included"]}
        form={{ source: "services" }}
      />
      {/* 2 */}
      <S.FeatureStrip items={C.STRIP} />
      {/* 3 */}
      <S.ServiceCards
        kicker="Services"
        title="What you can"
        hl="book with us"
        items={[
          { icon: "car", title: "Car Transport", text: "Intercity car shifting on open or enclosed carriers, door to door.", href: "/car-transport", tag: "Popular" },
          { icon: "star", title: "Enclosed & Luxury", text: "Covered carrier, higher insurance cover and a dedicated handler for premium cars.", href: "/car-transport" },
          { icon: "home", title: "Doorstep Pickup", text: "We collect your car from your home or office and deliver it to your new door.", href: "/our-process" },
          { icon: "box", title: "Multi-Car Moves", text: "Two or more cars on the same carrier for one price, handed over on the same day." },
          { icon: "users", title: "Corporate Relocation", text: "For HR teams moving employees. One invoice and a single point of contact." },
          { icon: "truck", title: "Dealer & Fleet Moves", text: "Multi-vehicle transfers between showrooms, hubs and rental fleets." },
        ]}
      />
      {/* 4 */}
      <S.UseCases tint items={I.USE_CASES} />
      <S.OptionCards kicker="Carrier types" title="Choose how it" hl="travels" items={C.CARRIERS} />
      {/* 5 */}
      <S.VsCards a="Open carrier" b="Enclosed carrier" rows={I.OPEN_VS_ENCLOSED} lead="More dots = better on that point." />
      <S.Tiles kicker="Vehicles" title="What we" hl="carry" items={C.VEHICLE_TILES} style="tint" />
      {/* 6 */}
      <S.ProcessRoute kicker="Process" title="Same five steps," hl="every time" steps={C.PROCESS} />
      {/* 7 */}
      <S.FlowDiagram tint kicker="Every service" title="Same journey," hl="every time" steps={I.JOURNEY} />
      <S.PriceTable />
      {/* 8 */}
      <S.CompareTable kicker="Worth comparing" title="Us vs. the" hl="other ways" {...C.COMPARE} />
      {/* 9 */}
      <S.Tiles kicker="Extras" title="Add-ons when you" hl="need them" items={C.ADDONS} />
      {/* 10 */}
      <S.Layers kicker="Included in every service" title="Six layers of" hl="protection" items={I.PROTECTION} />
      <S.PromiseBand items={C.PROMISES} />
      {/* 11 */}
      <S.IndiaRoutes tint title="Where our services" hl="run" hubs={I.NATIONAL_HUBS} />
      <S.RouteBoard routes={routes} />
      {/* 12 */}
      <S.Seasons items={C.SEASONS} />
      {/* 13 */}
      <S.CityGrid />
      {/* 14 */}
      <S.FAQ
        items={[
          ["Which carrier should I pick?", "For most cars, an open carrier works well. Pick enclosed for luxury, low-slung or freshly painted cars, and single-vehicle when your date can’t move."],
          ["Can you move a vehicle that doesn’t start?", "Yes, as long as it rolls and steers. Tell us when you request a quote so we can send a winch-equipped flatbed for pickup."],
          ["Do you move vehicles within the same city?", "Our focus is intercity moves. For a move within one city, we can arrange a flatbed if you need it, for example for a non-running vehicle."],
          ...C.BASE_FAQ.slice(2, 5),
        ]}
      />
      {/* 15 */}
      <S.CtaQuote title="Not sure which service fits?" sub="Send us the basics. We’ll recommend the right carrier and give you a fixed price." />
    </>
  );
}
