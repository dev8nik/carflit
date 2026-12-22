// Central site settings. Edit names, contact details, nav and indicative prices here.
export const SITE = {
  name: "CarFlit",
  tagline: "Car Shifting · Across India",
  // Your live domain. Set NEXT_PUBLIC_SITE_URL in your hosting settings, or edit the fallback here.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.carflit.in").replace(/\/$/, ""),
  // Head office (shown in the footer, contact page and Google business data)
  address: {
    line1: "708, Aryan 79, Jadhavwadi",
    locality: "Chikhali",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411062",
    country: "IN",
  },
  // Optional: a YouTube video ID (the part after watch?v=). When set, the hero shows a "Watch Video" button.
  youtubeId: "",
  // Add your profile links. Only the ones you fill in are shown in the footer.
  social: {
    youtube: "",
    instagram: "",
    facebook: "",
  },
};

export const NAV = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services", label: "All Services" },
      { href: "/car-transport", label: "Car Transport" },
      { href: "/car-transport-routes", label: "All Routes" },
      { href: "/cities", label: "Cities We Serve" },
      { href: "/car-transport-odisha", label: "Car Transport in Odisha" },
      { href: "/pricing", label: "Pricing Guide" },
      { href: "/car-transport-cost-calculator", label: "Cost Calculator" },
      { href: "/car-shifting-guide", label: "Car Shifting Guide" },
      { href: "/faqs", label: "FAQs" },
    ],
  },
  { href: "/our-process", label: "Our Process" },
  { href: "/about-us", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact-us", label: "Contact Us" },
];

// Indicative ranges shown on the Pricing page and elsewhere.
// These are placeholders — replace with your real rate card.
export const PRICE_BANDS = [
  { band: "Up to 300 km", eg: "Mumbai → Pune", car: "₹6,000 – ₹9,000", days: "1–2 days" },
  { band: "300 – 800 km", eg: "Bengaluru → Hyderabad", car: "₹9,000 – ₹14,000", days: "2–3 days" },
  { band: "800 – 1,500 km", eg: "Mumbai → Bengaluru", car: "₹12,000 – ₹19,000", days: "3–5 days" },
  { band: "1,500 km +", eg: "Delhi → Bengaluru", car: "₹15,000 – ₹25,000", days: "5–8 days" },
];

// Full rate card by car type (door to door, transit insurance and GST included).
// Hatchback / sedan / SUV on an open carrier; luxury cars on an enclosed carrier.
export const RATE_CARD = {
  cols: ["Hatchback", "Sedan", "SUV / MUV", "Luxury (enclosed)"],
  rows: [
    { band: "Up to 300 km", prices: ["₹5,500 – ₹8,000", "₹6,000 – ₹9,000", "₹7,000 – ₹11,000", "₹12,000 – ₹18,000"] },
    { band: "300 – 800 km", prices: ["₹8,000 – ₹12,000", "₹9,000 – ₹14,000", "₹11,000 – ₹17,000", "₹17,000 – ₹25,000"] },
    { band: "800 – 1,500 km", prices: ["₹11,000 – ₹17,000", "₹12,000 – ₹19,000", "₹15,000 – ₹23,000", "₹22,000 – ₹33,000"] },
    { band: "1,500 km +", prices: ["₹14,000 – ₹22,000", "₹15,000 – ₹25,000", "₹18,000 – ₹30,000", "₹28,000 – ₹45,000"] },
  ],
  notes: ["Enclosed carrier for a non-luxury car: about 50% more than open.", "Express dispatch and yard storage are quoted separately, before you book."],
};

export const VEHICLE_OPTIONS = [
  "Hatchback",
  "Sedan",
  "Compact SUV",
  "SUV / MUV",
  "Luxury car",
  "Electric car",
  "Vintage / classic car",
  "More than one car",
];

// Settings for the cost calculator and route-page estimates. PLACEHOLDERS: replace with your real rate card.
// anchors: [distance km, low ₹, high ₹] for a sedan on an open carrier; prices in between are interpolated.
export const CALC = {
  // [distance km, low ₹, high ₹] for a sedan on an open carrier, matching RATE_CARD above.
  anchors: [[0, 5500, 8000], [150, 6000, 9000], [300, 7500, 11000], [800, 11000, 16500], [1500, 14000, 22000], [2800, 18000, 28000]],
  car: { Hatchback: 0.9, Sedan: 1, "Compact SUV": 1.1, "SUV / MUV": 1.2, "Luxury car": 1.25, "Electric car": 1.05, "Vintage / classic car": 1.3 },
  carrier: { open: 1, enclosed: 1.5 },
};
