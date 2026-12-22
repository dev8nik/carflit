// Central site settings. Edit names, contact details, nav and indicative prices here.
export const SITE = {
  name: "CarFlit",
  tagline: "Car Shifting · Across India",
  // Your live domain. Set NEXT_PUBLIC_SITE_URL in your hosting settings, or edit the fallback here.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.carflit.in").replace(/\/$/, ""),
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
      { href: "/pricing", label: "Pricing Guide" },
      { href: "/car-transport-cost-calculator", label: "Cost Calculator" },
      { href: "/car-shifting-guide", label: "Car Shifting Guide" },
      { href: "/faqs", label: "FAQs" },
    ],
  },
  { href: "/our-process", label: "Our Process" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
];

// Indicative ranges shown on the Pricing page and elsewhere.
// These are placeholders — replace with your real rate card.
export const PRICE_BANDS = [
  { band: "Up to 300 km", eg: "Delhi → Jaipur", car: "₹5,500 – ₹8,500", days: "1–2 days" },
  { band: "300 – 800 km", eg: "Bengaluru → Hyderabad", car: "₹8,000 – ₹13,000", days: "2–4 days" },
  { band: "800 – 1,500 km", eg: "Mumbai → Bengaluru", car: "₹12,000 – ₹19,000", days: "3–6 days" },
  { band: "1,500 km +", eg: "Delhi → Bengaluru", car: "₹17,000 – ₹28,000", days: "6–10 days" },
];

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
  anchors: [[0, 4500, 7000], [300, 5500, 8500], [800, 9000, 14000], [1500, 13000, 20000], [2800, 20000, 30000]],
  car: { Hatchback: 0.92, Sedan: 1, "Compact SUV": 1.08, "SUV / MUV": 1.15, "Luxury car": 1.3, "Electric car": 1.05, "Vintage / classic car": 1.35 },
  carrier: { open: 1, enclosed: 1.6 },
};
