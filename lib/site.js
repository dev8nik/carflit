// Central site settings. Edit names, contact details, nav and indicative prices here.
export const SITE = {
  name: "Cloud Movers",
  tagline: "Car Transport",
  url: "https://www.cloudmovers.in", // TODO: replace with your real domain if different
  phone: "+91 78208 46208",
  phoneHref: "tel:+917820846208",
  email: "info@cloudmovers.in",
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
      { href: "/pricing", label: "Pricing Guide" },
      { href: "/cities", label: "Cities We Serve" },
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
