// Shared copy used across pages.

export const STRIP = [
  ["car", "Car Transport", "Hassle-free car shifting"],
  ["home", "Doorstep Pickup", "From your home or office"],
  ["pin", "Pan India Service", "Across all major cities"],
  ["shield", "Insured Transport", "Extra layer of safety"],
  ["clock", "On-Time Delivery", "Track your vehicle"],
];

export const WHY_POINTS = [
  ["shield", "100% Safe Transport"],
  ["hand", "Professional Team"],
  ["pin", "Pan India Network"],
  ["headset", "Dedicated Support"],
];

export const PROCESS = [
  { title: "Quote & booking", text: "You tell us the vehicle, both cities and a date. We call back with a fixed, all-in price and lock your slot." },
  { title: "Doorstep inspection", text: "Our pickup person photographs every panel, notes existing marks and reads the odometer, with you standing there." },
  { title: "Loading & securing", text: "Driven up the ramp, wheels chocked and strapped at four points through the tyres, so nothing ever touches the paint." },
  { title: "On the highway", text: "One coordinator handles your move from start to finish and sends you updates at each hub, so you never have to chase anyone." },
  { title: "Handover", text: "We do the same inspection again at your door and compare it with the pickup photos before you sign anything." },
];

export const PROMISES = [
  ["2×", "inspections, one at pickup and one at delivery, both photographed"],
  ["1", "coordinator who handles your move from booking to handover"],
  ["0", "extra charges added after your quote is confirmed"],
  ["15", "cities with doorstep pickup, plus the routes between them"],
];

export const VEHICLE_TILES = [
  { icon: "car", title: "Hatchbacks & sedans", text: "Swift, City, Verna, Dzire and the like. These are the cars we move most." },
  { icon: "truck", title: "SUVs & MUVs", text: "Creta, XUV700, Innova, Fortuner. We check the height before we pick a deck." },
  { icon: "star", title: "Luxury & low-slung", text: "Enclosed carrier with ramp extensions, so a low front lip never scrapes." },
  { icon: "bolt", title: "Electric cars", text: "Carried at a safe state of charge, with the charging cable logged and packed." },
  { icon: "clock", title: "Vintage & classic cars", text: "Enclosed carrier, extra padding on the straps and a higher declared value." },
  { icon: "key", title: "Brand-new cars", text: "Moving a car on temporary registration? We carry it with the dealer invoice and papers." },
  { icon: "wrench", title: "Non-running cars", text: "If it rolls and steers, a winch-equipped flatbed does the pickup." },
  { icon: "box", title: "Two cars together", text: "Moving more than one car? They travel on the same carrier and arrive the same day." },
];

export const COMPARE = {
  cols: ["CarFlit", "Driving it yourself", "Railway parcel"],
  rows: [
    ["Doorstep pickup & delivery", true, "—", false],
    ["Photo inspection at both ends", true, false, false],
    ["Transit insurance included", true, false, "Extra"],
    ["Wear on your tyres & engine", "None", "Thousands of km", "None"],
    ["Odometer stays the same", true, false, true],
    ["Fuel, tolls, hotels", "Included", "On you", "Plus local transport"],
    ["One person to call", true, "—", false],
  ],
};

export const DOCS_YOU_GET = [
  { icon: "doc", title: "Consignment note (LR)", text: "Your lorry receipt with a booking number, both addresses and the declared value of your vehicle." },
  { icon: "camera", title: "Pickup inspection report", text: "Photos of every panel with existing marks circled, plus the odometer reading and fuel level." },
  { icon: "shield", title: "Insurance certificate", text: "Goods-in-transit cover for the declared value, shared before your vehicle moves." },
  { icon: "check", title: "Delivery report", text: "The same checklist done at your door, so you can compare it with the pickup report." },
];

export const DOCS_NEEDED = [
  { icon: "doc", title: "RC copy", text: "A photocopy of the registration certificate. The original stays with you." },
  { icon: "shield", title: "Vehicle insurance", text: "A copy of your current policy. Expired? Tell us and we’ll explain your options." },
  { icon: "users", title: "Your ID", text: "Aadhaar, PAN or passport, so the consignment note is in your name." },
  { icon: "key", title: "One key", text: "We need one key for loading. Keep your spare with you." },
];

export const MYTHS = [
  ["Every transporter quotes the same, so pick the cheapest.", "Cheap quotes often leave out insurance, doorstep pickup or GST, and those come back as add-ons on delivery day. Compare the all-in figure."],
  ["Enclosed carriers are only for luxury cars.", "They’re also the better choice for anything with fresh paint, a custom wrap, or a long route through monsoon country."],
  ["Cars should travel with a full tank.", "A full tank only adds weight. About a quarter tank is enough to drive off the carrier and reach a pump."],
  ["The insurance on my car covers it during transport.", "Most private car policies don’t cover a vehicle as cargo on a truck. That’s why goods-in-transit cover is a separate document."],
];

export const SEASONS = [
  { icon: "rain", when: "June – September", title: "Monsoon", text: "Waterproof covers on every vehicle and extra tie-downs on the carrier. Ghat sections can add a day." },
  { icon: "flag", when: "September – November", title: "Festive rush", text: "Dussehra, Puja and Diwali fill carriers early. Book one to two weeks ahead if your dates are fixed." },
  { icon: "sun", when: "April – June", title: "Summer & school transfers", text: "The busiest stretch for job and school relocations. Shorter yard stops help keep batteries and tyres healthy." },
  { icon: "calendar", when: "December – January", title: "Fog in the north", text: "Highway runs out of Delhi, Punjab and UP can run slower. We tell you before dispatch if your date moves." },
];

export const BASE_FAQ = [
  ["How much does car transport cost?", "For a sedan, routes within about 300 km usually cost ₹6,000–₹9,000, and long routes like Delhi to Bengaluru ₹15,000–₹25,000. SUVs cost a little more and enclosed carriers about 50% more. Your exact price depends on the vehicle size, the route and the date. Ask for a quote and you’ll get a fixed figure."],
  ["How long will it take?", "Most routes take between one and ten days. Your quote gives an expected delivery window, and your coordinator updates you if anything changes."],
  ["Is my vehicle insured during transit?", "Yes. Every booking includes goods-in-transit cover for the value you declare, and the certificate is shared before your vehicle moves."],
  ["Can I keep things inside the car?", "Please don’t pack personal belongings in the car. They aren’t covered by transit insurance and can be a problem at state checkposts."],
  ["Do I need to be present at pickup and delivery?", "You, or someone you trust, needs to be there to sign the inspection report. That signature is what protects you."],
  ["What if there’s damage?", "We compare the delivery inspection with the pickup photos. Any new damage is noted on the spot and the claim process starts that day."],
];

export const CARRIERS = [
  { title: "Open carrier", best: "Best value for everyday cars on most routes.", points: ["Multi-vehicle double-deck truck", "Waterproof cover in the monsoon", "Lowest price per vehicle", "Departs when the carrier is full"], vehicle: "Sedan" },
  { title: "Enclosed carrier", pick: "Recommended for premium", best: "For luxury, low-slung or freshly painted cars, and monsoon routes.", points: ["Fully covered container", "Ramp extensions for low cars", "Away from dust, rain and stone chips", "Fewer vehicles per load"], vehicle: "Luxury car" },
  { title: "Single-vehicle carrier", best: "When the date matters more than the price, or for short city-to-city runs.", points: ["Just your vehicle", "Leaves the day you book", "Direct route, no hub stops", "Ideal for Mumbai–Pune or Delhi–Jaipur"], vehicle: "SUV / MUV" },
];

export const ADDONS = [
  { icon: "calendar", title: "Yard storage", text: "New flat not ready yet? We can keep your vehicle in our covered yard for a few extra days." },
  { icon: "bolt", title: "Express dispatch", text: "Skip the wait for a full carrier. We send it on the next departure at a higher rate." },
  { icon: "users", title: "Driver pickup", text: "For narrow lanes or society gates, our driver brings your vehicle to the loading point." },
  { icon: "shield", title: "Higher insurance cover", text: "Raise the declared value for premium cars and get a matching insurance certificate." },
];

// Home page: the four service cards (images live in public/images)
export const HOME_SERVICES = [
  { img: "/images/car-transport-sedan.webp", w: 520, h: 210, alt: "White sedan for door-to-door car transport", title: "Car Transport", text: "Safe & professional car shifting services", href: "/car-transport" },
  { img: "/images/car-carrier-truck-loaded.webp", w: 450, h: 290, alt: "Double-deck car carrier truck loaded with cars", photo: true, title: "Car Carrier Trucks", text: "Double-deck carriers built only for cars", href: "/services" },
  { img: "/images/doorstep-car-pickup.webp", w: 490, h: 220, alt: "House for doorstep car pickup", title: "Doorstep Pickup", text: "We pick up from your home or office", href: "/our-process" },
  { img: "/images/pan-india-car-transport-map.webp", w: 315, h: 230, alt: "Map of India showing pan-India car transport", title: "Pan India Service", text: "Available in all major cities", href: "/cities" },
];

// Home page: "How It Works" in four steps
export const HOW_STEPS = [
  { icon: "form", title: "Request a Quote", text: "Fill in your car details" },
  { icon: "calendar", title: "Schedule Pickup", text: "Choose a convenient date & time" },
  { icon: "truck", title: "We Transport", text: "Your car is safely transported" },
  { icon: "checkfill", title: "Get Delivery", text: "Receive your car at the destination" },
];

// Customer reviews for the "Happy Customers" section.
// The section stays hidden until you add at least one REAL review here. Example:
// { name: "Customer name", city: "Pune → Delhi", text: "What they said, in their words.", stars: 5 },
export const REVIEWS = [];

// Home page: "Why Choose CarFlit?" icons
export const HOME_WHY = [
  ["shield", "100% Safe & Secure"],
  ["clock", "On-Time Delivery"],
  ["headset", "24x7 Customer Support"],
  ["rupee", "Affordable Pricing"],
];
