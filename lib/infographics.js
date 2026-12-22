// Content for the infographic sections (components/sections/infographics.jsx).
// Numbers here describe how the service works or come from the indicative price guide in lib/site.js.
// Don't add customer counts or ratings here unless they're real.
import { CITIES } from "./cities";
import { PRICE_BANDS } from "./site";

// Approximate city coordinates [lat, lon] for the India route map.
export const CITY_COORDS = {
  Delhi: [28.61, 77.21], Mumbai: [19.08, 72.88], Bengaluru: [12.97, 77.59], Hyderabad: [17.39, 78.49],
  Chennai: [13.08, 80.27], Kolkata: [22.57, 88.36], Pune: [18.52, 73.86], Ahmedabad: [23.02, 72.57],
  Jaipur: [26.91, 75.79], Lucknow: [26.85, 80.95], Chandigarh: [30.73, 76.78], Kochi: [9.93, 76.27],
  Indore: [22.72, 75.86], Bhubaneswar: [20.3, 85.82], Guwahati: [26.14, 91.74], Goa: [15.49, 73.83],
  Bhopal: [23.26, 77.41], Coimbatore: [11.02, 76.96], Patna: [25.59, 85.14], Raipur: [21.25, 81.63],
  Shillong: [25.58, 91.89], Shimla: [31.1, 77.17], Siliguri: [26.73, 88.4], Thiruvananthapuram: [8.52, 76.94],
  Visakhapatnam: [17.69, 83.22], Cuttack: [20.46, 85.88], Balasore: [21.49, 86.93], Angul: [20.84, 85.1], Paradip: [20.32, 86.61], Durgapur: [23.55, 87.32],
};

// Map lines: each city page hub with its main routes
export const NATIONAL_HUBS = [
  { from: "Delhi", to: ["Mumbai", "Bengaluru", "Kolkata", "Jaipur", "Chandigarh", "Lucknow"] },
  { from: "Mumbai", to: ["Pune", "Ahmedabad", "Goa", "Hyderabad", "Bengaluru"] },
  { from: "Bengaluru", to: ["Chennai", "Kochi", "Hyderabad"] },
  { from: "Kolkata", to: ["Guwahati", "Bhubaneswar", "Durgapur"] },
  { from: "Bhubaneswar", to: ["Visakhapatnam", "Balasore", "Paradip"] },
];
export const cityHub = (c) => [{ from: c.short, to: c.routes.map((r) => r[0]) }];

export const KEY_FACTS = [
  { icon: "pin", n: String(CITIES.length), label: "cities with doorstep pickup", note: "plus the towns on our routes" },
  { icon: "camera", n: "2", label: "photo inspections", note: "one at pickup, one at delivery" },
  { icon: "shield", n: "4-point", label: "wheel strapping", note: "straps never touch the paint" },
  { icon: "rupee", n: "₹0", label: "hidden charges", note: "your quote is the price you pay" },
];

export const PROMISE_FACTS = [
  { icon: "users", n: "1", label: "coordinator per move", note: "one name, one number" },
  { icon: "clock", n: "1–10", label: "days on most routes", note: "depends on distance" },
  { icon: "doc", n: "4", label: "documents you receive", note: "LR, two reports, insurance" },
  { icon: "phone", n: "24x7", label: "customer support", note: "your coordinator stays reachable" },
];

// Transit time by distance band, from the price guide
const daysMax = (d) => Number(String(d).split(/[–-]/).pop().replace(/\D/g, "")) || 1;
export const TRANSIT_BARS = PRICE_BANDS.map((p) => ({ label: p.band, sub: p.eg, value: daysMax(p.days), display: p.days }));

export const routeBars = (c) => c.routes.map(([to, km, days]) => ({ label: `${c.short} → ${to}`, sub: `${days} days`, value: km, display: `~${km.toLocaleString("en-IN")} km` }));

export const JOURNEY = [
  { icon: "form", title: "Quote", text: "Four details online or one call." },
  { icon: "calendar", title: "Booking", text: "Fixed price, pickup slot locked." },
  { icon: "camera", title: "Inspection", text: "Photos of every panel at your door." },
  { icon: "truck", title: "Loading", text: "Ramp up, chocks in, 4-point straps." },
  { icon: "route", title: "Transit", text: "Updates at every hub." },
  { icon: "checkfill", title: "Handover", text: "Same inspection, then you sign." },
];

export const AFTER_SUBMIT = [
  { icon: "form", title: "You send the form", text: "Car type, cities and your number." },
  { icon: "phone", title: "We call you back", text: "A coordinator checks the details." },
  { icon: "rupee", title: "Fixed price", text: "All-in figure: no add-ons later." },
  { icon: "calendar", title: "Slot confirmed", text: "Pickup date and delivery window." },
  { icon: "doc", title: "Paperwork shared", text: "LR and insurance before it moves." },
];

export const INSPECTION_POINTS = [
  { title: "Front bumper & lights", text: "Scratches, cracks and headlight condition." },
  { title: "Windscreen & roof", text: "Chips, cracks and roof dents." },
  { title: "Doors & side panels", text: "Each panel photographed, existing marks circled." },
  { title: "Wheels & tyres", text: "Alloy scuffs and tread, front and rear." },
  { title: "Rear bumper & boot", text: "Parking dents, tail lamps, boot lid." },
  { title: "Interior & odometer", text: "Reading, fuel level and dashboard warnings." },
  { title: "Mirrors & accessories", text: "Mirrors, antenna, spoilers and fitted extras." },
  { title: "Keys & documents", text: "Number of keys and RC copy logged on the LR." },
];

export const PROTECTION = [
  { icon: "camera", title: "Photo inspection", text: "Every panel recorded before the car moves." },
  { icon: "key", title: "Wheel chocks & 4-point straps", text: "The car can’t roll and nothing touches the paint." },
  { icon: "truck", title: "Car-only carriers", text: "No furniture or parcels loaded around your car." },
  { icon: "rain", title: "Weather cover", text: "Waterproof covers on monsoon routes, or a fully enclosed carrier." },
  { icon: "shield", title: "Transit insurance", text: "Goods-in-transit cover for the value you declare." },
  { icon: "check", title: "Delivery check", text: "Compared with pickup photos before you sign." },
];

export const PRICE_FACTORS = [
  { icon: "route", title: "Distance & route", text: "Longer routes cost more, but less per kilometre. Popular routes are cheaper.", impact: "High" },
  { icon: "car", title: "Car size", text: "An SUV takes more deck space than a hatchback.", impact: "Medium" },
  { icon: "truck", title: "Carrier type", text: "Enclosed and single-vehicle carriers cost more than open ones.", impact: "High" },
  { icon: "calendar", title: "Season & date", text: "Festive and school-transfer months fill up fast.", impact: "Medium" },
  { icon: "home", title: "Pickup point", text: "Narrow lanes may need a driver or flatbed to the loading point.", impact: "Low" },
  { icon: "shield", title: "Declared value", text: "A higher declared value means a higher insurance premium.", impact: "Low" },
];

export const PREP_DAYS = [
  { when: "7 days before", icon: "calendar", title: "Book your slot", text: "Confirm the date and pickup address." },
  { when: "3 days before", icon: "doc", title: "Ready the papers", text: "RC copy, insurance copy and your ID." },
  { when: "1 day before", icon: "car", title: "Prepare the car", text: "Wash it, empty it, quarter tank of fuel." },
  { when: "Pickup day", icon: "camera", title: "Inspect together", text: "Walk around the car and sign the report." },
  { when: "Delivery day", icon: "checkfill", title: "Check & receive", text: "Compare with the pickup photos, then sign." },
];

export const MOVE_WEEK = [
  { when: "Day 0", icon: "form", title: "Quote & book", text: "Price fixed, slot confirmed." },
  { when: "Day 1", icon: "camera", title: "Pickup", text: "Inspection and loading." },
  { when: "Day 2+", icon: "truck", title: "On the road", text: "Hub updates from your coordinator." },
  { when: "Arrival", icon: "pin", title: "Destination hub", text: "We call to fix a delivery time." },
  { when: "Delivery", icon: "home", title: "At your door", text: "Inspection and handover." },
];

export const DOS = [
  "Wash the car so marks are easy to see",
  "Photograph it yourself too, with the date on",
  "Keep about a quarter tank of fuel",
  "Remove toll tags, chargers and dashcams you want to keep",
  "Note the odometer reading",
  "Be there, or send someone you trust, to sign",
];
export const DONTS = [
  "Leave personal belongings inside the car",
  "Fill the tank to the top",
  "Hand over your only key",
  "Sign a delivery report before checking the car",
  "Pay extra charges that weren’t in your quote",
  "Leave the alarm armed or loose parts unsecured",
];

export const GLOSSARY = [
  ["LR / Consignment note", "The lorry receipt: your booking record with both addresses, the car’s details and its declared value."],
  ["Declared value", "The value you put on your car for transit insurance. Claims are settled against it."],
  ["Goods-in-transit insurance", "Cover for the car while it’s cargo on a truck. Your own car policy usually doesn’t cover this."],
  ["Open carrier", "A double-deck truck that carries several cars, open to the air. The most common and lowest-cost option."],
  ["Enclosed carrier", "A covered truck that protects cars from dust, rain and stone chips."],
  ["Hub", "A yard on the route where carriers stop, swap or load cars for the next leg."],
  ["Doorstep pickup", "We collect the car from your home or office rather than you driving it to a yard."],
  ["Delivery window", "The range of dates your car is expected to arrive, given with your quote."],
];

export const PRICE_GLOSSARY = [
  ["All-in price", "Pickup, transport, delivery, insurance and GST in one figure."],
  ["GST", "Tax on goods transport services. It’s included in our quoted price."],
  ["Declared value", "Sets the insurance premium. You choose it, usually close to the car’s market value."],
  ["Express dispatch", "Sends your car on the next carrier instead of waiting for a full load. Costs more."],
  ["Yard storage", "Keeping the car at our yard for extra days if you aren’t ready to receive it."],
  ["Single-vehicle carrier", "A truck for one car: direct route and a fixed day, at a higher price."],
];

export const USE_CASES = [
  { icon: "briefcase", title: "Job transfer", text: "Moving cities for work and can’t spend four days driving.", tip: "Ask your HR about relocation cover" },
  { icon: "car", title: "Bought a car elsewhere", text: "Found the right used car in another city? We bring it home.", tip: "Keep the sale papers handy" },
  { icon: "home", title: "Family relocation", text: "Everyone flies or takes the train; the car arrives separately.", tip: "Book with your house move date" },
  { icon: "users", title: "Students & parents", text: "Sending a car to a college city, or bringing it back after.", tip: "Plan around term dates" },
  { icon: "globe", title: "Returning to India", text: "Moving back and need the family car in your new city.", tip: "We can store it till you land" },
  { icon: "star", title: "Premium & classic cars", text: "Cars that shouldn’t do highway kilometres.", tip: "Choose an enclosed carrier" },
];

export const OPEN_VS_ENCLOSED = [
  { label: "Price (more dots = cheaper)", a: 5, b: 3 },
  { label: "Protection from dust & rain", a: 3, b: 5 },
  { label: "Departures available", a: 5, b: 3 },
  { label: "Best for luxury & classic cars", a: 2, b: 5 },
  { label: "Good for everyday cars", a: 5, b: 4 },
];

export const CITY_FACTS = (c) => [
  { icon: "pin", n: String(c.areas.length) + "+", label: `areas covered in ${c.short}`, note: "doorstep pickup" },
  { icon: "route", n: String(c.routes.length), label: "regular routes", note: `from ${c.short}` },
  { icon: "clock", n: `${c.routes.map((r) => r[2]).sort((a, b) => parseInt(a) - parseInt(b))[0]}`, label: "days on the shortest route", note: "door to door" },
  { icon: "camera", n: "2", label: "photo inspections", note: "pickup and delivery" },
];
