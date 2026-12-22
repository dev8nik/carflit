import * as S from "@/components/sections";
import * as C from "@/lib/content";
import { CITIES } from "@/lib/cities";
import * as I from "@/lib/infographics";
import { pageMeta } from "@/lib/seo";
import { POPULAR, inr } from "@/lib/routes";
import { SERVICES_BLOCKS } from "@/lib/guide";

export const metadata = pageMeta({
  title: "Car Transport Services: Open, Enclosed & Multi-Car",
  description: "All CarFlit car transport services: open and enclosed carriers, luxury and EV transport, multi-car moves, corporate relocation and doorstep pickup across India.",
  path: "/services",
});

export default function Services() {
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
      <S.LinkGrid kicker="Popular routes" title="Where our services" hl="run most" items={POPULAR.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))} cols={4} />
      <p className="ig-note" style={{ marginTop: -40, marginBottom: 40 }}><a href="/car-transport-routes" className="hl">See all 210 car transport routes →</a></p>
      {/* 12 */}
      <S.Seasons items={C.SEASONS} />
      {/* 13 */}
      <S.CityGrid />
      {/* 14 */}
      <S.Prose kicker="Service guide" title="Every CarFlit car transport" hl="service, explained" blocks={SERVICES_BLOCKS} tint />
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
