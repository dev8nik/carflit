// Car shifting guide content: used on /car-shifting-guide and summarised on route and city pages.

export const PHASES = [
  {
    title: "Before shifting",
    icon: "calendar",
    items: [
      "Book 5–7 days ahead (2 weeks in festive season)",
      "Keep RC, insurance, PUC and ID copies ready",
      "Check your insurance and PUC won’t expire in transit",
      "Wash the car so every mark is visible",
      "Take dated photos and a walk-around video",
      "Remove valuables, FASTag holder items, dashcam",
      "Leave about a quarter tank of fuel",
      "Check tyres, battery and for any leaks",
      "Fold mirrors; remove loose roof racks and antennas",
      "Give a spare key, keep your main key",
    ],
  },
  {
    title: "During transit",
    icon: "truck",
    items: [
      "Keep your LR (consignment note) number handy",
      "Save your coordinator’s name and number",
      "Expect updates at hubs, not minute-by-minute",
      "Plan a buffer day for weather or checkposts",
      "Don’t book the car for urgent use on arrival day",
      "Share any change of delivery address early",
      "Arrange someone to receive the car if you can’t",
    ],
  },
  {
    title: "After delivery",
    icon: "checkfill",
    items: [
      "Inspect in daylight, or with a torch at night",
      "Compare every panel with your pickup photos",
      "Check odometer, fuel and warning lights",
      "Note any new damage on the delivery receipt before signing",
      "Photograph any damage on the spot",
      "Check tyre pressure before a long drive",
      "Update address on RC and insurance",
      "Re-register within 12 months if you changed state",
    ],
  },
];

export const DOCUMENTS = [
  { icon: "doc", title: "RC copy", text: "Registration certificate (or the smart card copy), showing you own the car." },
  { icon: "shield", title: "Valid insurance", text: "Your current motor policy. Transit insurance is separate and included in our price." },
  { icon: "eye", title: "PUC certificate", text: "A valid Pollution Under Control certificate, as for any car on the road." },
  { icon: "users", title: "Photo ID", text: "Aadhaar, PAN, passport or driving licence of the owner or the person handing over." },
  { icon: "key", title: "Authorisation letter", text: "Only if someone else hands over or receives the car for you." },
  { icon: "rupee", title: "Loan / lender details", text: "If the car is hypothecated. You’ll need the lender’s NOC later if you re-register in a new state." },
];

export const GUIDE_BLOCKS = [
  {
    h: "Should you drive or transport your car?",
    p: [
      "For short trips under 300 km, driving can make sense if you have the time. Beyond that, the sums change: fuel, tolls, food, one or more hotel nights, a day or more of leave, plus wear on tyres and clutch, and the risk of driving unfamiliar highways when you’re already tired from packing.",
      "A car carrier also keeps kilometres off the odometer, which matters for warranty, service intervals and resale. If you’re moving with family, everyone can fly or take a train while the car follows on a truck.",
    ],
    list: [
      "**Drive it** if the route is short, you enjoy driving and your dates are flexible.",
      "**Transport it** for long routes, new or premium cars, tight relocation dates, or when no one is free to drive.",
    ],
    links: [["/car-transport-cost-calculator", "Estimate your transport cost"], ["/blog/car-transport-vs-driving-cost", "Real costs on 5 routes"], ["/blog/car-transport-by-train-vs-road", "Train vs truck compared"]],
  },
  {
    h: "How to choose a car transport company",
    p: ["Most problems with car shifting come from vague quotes and missing paperwork. Before you book any company, including us, ask for these in writing:"],
    list: [
      "**An all-in price**: pickup, transport, delivery, insurance and GST, with no ‘extra on delivery’.",
      "**A consignment note (LR)** with both addresses, the car’s details and the declared value.",
      "**Transit insurance details**: who the insurer is and what value the car is covered for.",
      "**A written pickup inspection report** with photos, signed by both sides.",
      "**A delivery window**, not just ‘3–4 days approx.’ on a phone call.",
      "**A car-only carrier**, so your car isn’t squeezed between household goods.",
    ],
    tip: "Be wary of quotes far below everyone else’s. The difference usually comes back as ‘unloading charges’ or a car left waiting at a yard for a full load.",
  },
  {
    h: "Open vs enclosed car carriers",
    p: [
      "An open carrier is a double-deck truck carrying several cars, open to the air. It’s what most car transport in India uses, and it’s fine for everyday cars.",
      "An enclosed carrier is a covered truck. It protects the car from dust, rain and stone chips, and usually carries fewer cars, so it costs more. It’s worth it for luxury, vintage or freshly painted cars, and for long monsoon routes.",
    ],
    links: [["/services", "Compare our carrier options"]],
  },
  {
    h: "Preparing your car the day before pickup",
    list: [
      "**Wash it.** Dirt hides scratches, and the pickup report is only as good as what can be seen.",
      "**Photograph it.** Take dated photos of all four sides, the roof, wheels and interior, and a short video walking around the car.",
      "**Empty it.** Remove personal items, chargers, sunglasses and documents from the glovebox. Leave the spare wheel and toolkit.",
      "**Quarter tank.** Enough to drive on and off the carrier and reach a pump. A full tank only adds weight.",
      "**Note the odometer.** Write down the reading and the fuel level.",
      "**Check for leaks.** Tell us about any oil or coolant leak; carriers have cars below yours.",
      "**Secure loose parts.** Fold mirrors, retract antennas, remove bike racks or detachable spoilers.",
      "**Disable the alarm**, or show the crew how to switch it off.",
    ],
  },
  {
    h: "What happens at pickup",
    p: [
      "Our crew walks around the car with you and records its condition on the inspection report, with photos of each panel. Existing scratches and dents are marked so they can’t be confused with new ones later. You check the report, both sides sign, and you get a copy with the consignment note.",
      "The car is then driven up the ramp, wheels are chocked and strapped at four points through the wheels (never over the body), and the handbrake is set.",
    ],
    links: [["/our-process", "See our full process"]],
  },
  {
    h: "During transit",
    p: [
      "Carriers stop at hubs along the way to load or unload other cars. Your coordinator shares an update as your car moves between hubs and calls you a day before arrival to fix a delivery time.",
      "Weather, festival traffic and state checkposts can add a day on long routes. Plan your first days at the new place so you don’t need the car the moment you land.",
    ],
  },
  {
    h: "Checking your car at delivery",
    p: ["The delivery inspection is your most important protection. Take your time: the crew will wait."],
    list: [
      "**Inspect in good light.** Daylight is best. At night, use a torch and look at each panel from different angles.",
      "**Use the pickup report.** Compare every panel against it and against your own photos.",
      "**Check inside too**: dashboard warning lights, odometer (a few kilometres for loading is normal), fuel level and accessories.",
      "**Dust is normal** on an open carrier. A wash usually takes care of it.",
      "**Note new damage before you sign**, describing where it is and how big. Photograph it with the carrier in the frame.",
      "**Drive it gently first.** Check tyre pressure, and listen for anything unusual on a short drive.",
    ],
    tip: "Once you sign a clean delivery receipt, a damage claim becomes much harder. Note anything you’re unsure about.",
  },
  {
    h: "If something is damaged",
    list: [
      "**Write it on the delivery receipt** before signing, and take photos straight away.",
      "**Tell your coordinator the same day.** The insurance claim is raised against the consignment note.",
      "**Get a repair estimate** from an authorised workshop if asked.",
      "**Keep everything**: pickup report, delivery receipt, photos, estimate and invoices.",
    ],
  },
  {
    h: "Moving to a new state: RTO rules",
    p: [
      "Under Section 47 of the Motor Vehicles Act, 1988, you can use your car in another state on its current registration for up to 12 months. If you stay longer, you need to register it in the new state.",
      "The usual process: apply for a No Objection Certificate (NOC) from your current RTO (Form 28), pay road tax in the new state on a pro-rata basis and get a new number, then apply to your old state for a refund of the unused road tax. If the car is on a loan, you’ll also need an NOC from the lender. Documents and fees vary by state, so check with the RTO before you apply.",
    ],
    links: [["/blog/transfer-car-registration-another-state", "Step-by-step re-registration guide"], ["https://parivahan.gov.in/", "Parivahan Sewa (Govt. of India)"], ["https://morth.gov.in/", "Ministry of Road Transport & Highways"]],
  },
  {
    h: "BH-series (Bharat) number plates",
    p: [
      "The BH series, introduced by MoRTH in September 2021, lets eligible owners move between states without re-registering. It’s open to defence personnel, central and state government and PSU employees, and employees of private companies with offices in four or more states or union territories.",
      "Cars on a regular state number can also be converted to BH series if the owner becomes eligible, subject to paying the applicable tax. If you move often for work, it’s worth checking with your employer and RTO.",
    ],
  },
  {
    h: "Electric, luxury and vintage cars",
    sub: [
      { h3: "Electric cars", p: ["Tell us the model at booking. We record the charge level at pickup and delivery. Keep the charging cable with you unless it’s fixed to the car."] },
      { h3: "Luxury and low-clearance cars", p: ["Choose an enclosed carrier and raise the declared value to the car’s market value. Mention low ground clearance so the crew uses ramp extensions."] },
      { h3: "Vintage and non-running cars", p: ["Non-running cars that roll and steer can be winched onto a flatbed. Classic cars travel enclosed with extra soft straps."] },
    ],
  },
];

// Extra FAQs: service-type questions people search for.
export const SERVICE_FAQ = [
  ["What is car transport service?", "Car transport, also called car shifting, car carrier or car logistics service, is moving your car from one city to another on a truck instead of driving it. CarFlit collects the car from your door, carries it on a car carrier and delivers it to your new address."],
  ["Do you offer door-to-door car transport?", "Yes, every CarFlit booking is door to door: pickup from your home or office and delivery to your new address. If a street is too narrow for a carrier, the car is driven or flatbedded for the last stretch."],
  ["Do you transport cars within the same city?", "We focus on intercity car transport between the cities we serve and towns on our routes. For short local moves, driving the car or using a local driver is usually cheaper."],
  ["Can you transport a car I bought in another city?", "Yes. Many customers buy a used car in another city and have us bring it home. Keep the sale papers and Form 29/30 copies with the car’s documents."],
  ["Can you pick up a new car from a dealer?", "Yes. We can collect a new car from a dealership with the invoice and temporary registration papers, and deliver it to you in another city."],
  ["Do you transport luxury and sports cars?", "Yes, on enclosed carriers with a higher declared value. Tell us about low ground clearance so we bring ramp extensions."],
  ["Do you transport electric cars?", "Yes. We record the charge level at pickup and delivery and load the car in Park with the handbrake on."],
  ["Can you transport a non-running car?", "If it rolls and steers, yes, on a flatbed with a winch. Tell us when you book."],
  ["Can I move more than one car?", "Yes. Two or more cars can travel on the same carrier, which costs less than separate bookings."],
  ["Do you offer corporate or employee car relocation?", "Yes. Companies relocating staff can book through us, and we share a separate invoice for reimbursement."],
  ["Can you store my car until I’m ready?", "Yes, if your new home isn’t ready, we can hold the car at our yard for a few days. Ask for storage in your quote."],
  ["Is there an extra charge for pickup from my home?", "No. Doorstep pickup and delivery are included in the quoted price."],
  ["Will my car be driven during transport?", "Only for loading and unloading, and the last stretch if the carrier can’t reach your street. The odometer usually changes by just a few kilometres."],
  ["How do I track my car?", "Your coordinator shares updates as the car moves between hubs, and calls before delivery to fix a time."],
  ["What if my delivery address changes?", "Tell your coordinator as early as possible. A change within the same city is usually free; another city is re-quoted."],
  ["Can someone else hand over or receive my car?", "Yes, with an authorisation letter and their photo ID."],
  ["Is car transport cheaper than driving?", "On long routes, usually yes once you add fuel, tolls, hotel stays, food and time off work, and you avoid wear and kilometres on the car."],
  ["Do you transport cars by train?", "No. We use road car carriers for door-to-door service. Train transport needs you to drop and collect the car at stations."],
];

// Long-form content for core pages.
export const PILLAR_BLOCKS = [
  {
    h: "What is car transport?",
    p: [
      "Car transport (also called car shifting, car carrier service or car logistics) means moving your car between cities on a truck instead of driving it. With CarFlit it’s door to door: we collect the car from your home or office, carry it on a car carrier and deliver it to your new address.",
      "It’s the usual choice when you relocate for work, buy a car in another city, send a car to family, or simply don’t want to spend days on the highway.",
    ],
  },
  {
    h: "How CarFlit car transport works",
    list: [
      "**Quote**: tell us your car, cities and date. You get a fixed, all-in price.",
      "**Pickup inspection**: photos of every panel at your door, signed by both sides.",
      "**Loading**: driven up the ramp, wheels chocked, strapped at four points through the wheels.",
      "**Transit**: your coordinator shares updates as the carrier moves between hubs.",
      "**Delivery**: same inspection at your new door, compared with the pickup photos.",
    ],
    links: [["/our-process", "Our process in detail"], ["/car-shifting-guide", "Car shifting checklist"]],
  },
  {
    h: "Car transport charges",
    p: [
      "Charges depend mainly on distance, car size and carrier type. A short route under 300 km typically costs a few thousand rupees; a cross-country route like Delhi to Bengaluru costs more but less per kilometre. CarFlit quotes include pickup, delivery, transit insurance and GST.",
    ],
    links: [["/pricing", "Pricing guide"], ["/car-transport-cost-calculator", "Cost calculator"]],
  },
  {
    h: "Routes and cities we cover",
    p: [
      "We run door-to-door car transport between 21 cities (Delhi NCR, Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Kolkata, Ahmedabad, Jaipur, Lucknow, Chandigarh, Kochi, Indore, Bhubaneswar, Guwahati and Visakhapatnam, plus Durgapur and our strong Odisha network in Cuttack, Balasore, Angul and Paradip) and towns along the highways between them. That’s more than 350 city-to-city routes, each with its own guide.",
    ],
    links: [["/car-transport-routes", "All car transport routes"], ["/cities", "Cities we serve"]],
  },
  {
    h: "Why choose CarFlit",
    list: [
      "**Cars only**: no furniture or household goods loaded around your car.",
      "**One fixed price**: no unloading or ‘extra on delivery’ charges.",
      "**Insurance included** for the value you declare.",
      "**Two photo inspections**, at pickup and at delivery.",
      "**One coordinator** from booking to handover.",
    ],
  },
];

export const SERVICES_BLOCKS = [
  { h: "Door-to-door car transport", p: ["Our standard service: pickup from your door, transport on an open car carrier and delivery to your new address. It’s the best-value option for everyday hatchbacks, sedans and SUVs."] },
  { h: "Enclosed car transport", p: ["A covered carrier that protects your car from dust, rain, road grime and stone chips. Choose it for luxury, sports, vintage or freshly painted cars, and for long routes in the monsoon."] },
  { h: "Luxury and premium car transport", p: ["Enclosed carrier, soft straps, ramp extensions for low ground clearance and a higher declared value. Tell us the model when you book and we plan the loading around it."] },
  { h: "Electric car transport", p: ["We move EVs from all major brands. The charge level is recorded at pickup and delivery, and the car travels in Park with the handbrake on."] },
  { h: "Used car delivery", p: ["Bought a car in another city? We collect it from the seller or dealer and deliver it to your door, so you don’t have to travel to fetch it."] },
  { h: "New car pickup from dealers", p: ["We collect new cars from dealerships with the invoice and temporary registration, and deliver them to buyers in other cities."] },
  { h: "Multi-car and corporate relocation", p: ["Moving two or more cars, or relocating employees? Cars can travel together on one carrier, and companies get consolidated invoicing for reimbursement."] },
  { h: "Short-term car storage", p: ["If your new home isn’t ready, we can hold your car at our yard for a few days and deliver when you are."] },
];

export const PRICING_BLOCKS = [
  { h: "How car transport charges are calculated", p: ["Every CarFlit quote starts with the road distance and your car’s size, then the carrier type. After that we account for the season, how busy the route is, and whether pickup needs a driver or flatbed to reach the carrier."], links: [["/car-transport-cost-calculator", "Try the cost calculator"]] },
  { h: "What’s included in the price", list: ["**Doorstep pickup** and delivery", "**Loading, strapping and transport**", "**Goods-in-transit insurance** for the declared value", "**GST**", "**Inspection reports** at both ends"] },
  { h: "What can add to the price", list: ["**Enclosed carrier** instead of open", "**Express dispatch** on the next carrier", "**Higher declared value** for premium cars", "**Yard storage** if you can’t receive the car on time"], tip: "These are always shown in your quote before you book, never added on delivery." },
  { h: "How to get the best price", list: ["Book 5–7 days ahead", "Avoid festive weeks and month-ends", "Be flexible by a day on pickup", "Choose an open carrier for everyday cars", "Move two cars together"] },
];
