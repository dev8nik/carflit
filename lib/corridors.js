// Hand-written road notes for the busiest corridors. Keys are the two city names sorted A→Z.
// Each entry works in both directions. Fields: road, via, notes (paragraphs), watch (list), best.
export const CORRIDORS = {
  "Bengaluru|Pune": {
    origin: "Pune",
    road: "NH 48 (the old Pune–Bengaluru highway)",
    via: ["Satara", "Kolhapur", "Belagavi", "Hubballi–Dharwad", "Davanagere", "Chitradurga", "Tumakuru"],
    notes: [
      "This is one of India’s busiest relocation corridors, linking two big IT and manufacturing cities. Carriers run it almost every day in both directions, so slots are easy to find and transit is predictable.",
      "Leaving Pune, the highway climbs the Khambatki ghat near Satara before flattening out across the Deccan plateau through Karnataka. It’s a wide, mostly four- and six-lane road with tolls along the way.",
    ],
    watch: ["Khambatki ghat traffic, especially in the monsoon", "Heavy truck movement around Kolhapur and Belagavi", "Weekend jams at Bengaluru’s Tumakuru Road entry"],
    best: "Any time of year; allow an extra day from July to September.",
  },
  "Bengaluru|Mumbai": {
    origin: "Mumbai",
    road: "the Mumbai–Pune Expressway and NH 48",
    via: ["Pune", "Satara", "Kolhapur", "Belagavi", "Hubballi", "Davanagere", "Chitradurga", "Tumakuru"],
    notes: [
      "Mumbai to Bengaluru runs over the Western Ghats on the Mumbai–Pune Expressway, then follows NH 48 south through Maharashtra and Karnataka. It’s a high-frequency carrier route, used heavily by people moving between the two cities for work.",
      "Most Mumbai pickups happen by driver or flatbed because building compounds and narrow suburban lanes can’t take a carrier. Your car is loaded at a yard on the city edge.",
    ],
    watch: ["Monsoon fog and slow traffic on the expressway ghat section", "Night-time entry restrictions for trucks in parts of Mumbai", "Bengaluru city traffic on delivery day: early slots help"],
    best: "October to May is smoothest; the monsoon adds a day.",
  },
  "Bengaluru|Delhi": {
    origin: "Delhi",
    road: "NH 44, India’s north–south corridor",
    via: ["Agra", "Gwalior", "Jhansi", "Sagar", "Nagpur", "Hyderabad", "Kurnool", "Anantapur"],
    notes: [
      "At over 2,000 km, Delhi to Bengaluru is one of the longest regular car transport routes in India. Carriers follow NH 44 almost the whole way, crossing seven states, with hub stops at Nagpur or Hyderabad.",
      "Driving it yourself takes three to four long days plus fuel, tolls and hotels. On a carrier, your car arrives without that wear, and you can fly.",
    ],
    watch: ["Winter fog north of Gwalior in December–January", "Summer heat through central India in May", "State checkposts that can add a few hours"],
    best: "February–March and October–November are the most predictable months.",
  },
  "Bengaluru|Hyderabad": {
    origin: "Hyderabad",
    road: "NH 44",
    via: ["Kurnool", "Anantapur", "Penukonda"],
    notes: [
      "A straight, fast run down NH 44 between two of India’s biggest tech hubs. It’s one of the shortest major routes we cover, and carriers leave frequently in both directions.",
      "Because the road is mostly divided four- and six-lane highway, transit times are reliable; the main variable is city traffic at either end.",
    ],
    watch: ["Hyderabad Outer Ring Road congestion at peak hours", "Summer heat in the Rayalaseema stretch around Anantapur"],
    best: "Good all year.",
  },
  "Delhi|Mumbai": {
    origin: "Delhi",
    road: "NH 48 corridor, with parts of the new Delhi–Mumbai Expressway",
    via: ["Jaipur", "Ajmer", "Udaipur", "Ahmedabad", "Vadodara", "Surat"],
    notes: [
      "India’s two largest metros are linked by the NH 48 corridor through Rajasthan and Gujarat, and increasingly by sections of the new Delhi–Mumbai Expressway. It’s a busy carrier route with frequent departures.",
      "In Delhi NCR, trucks can’t enter most areas during the day, so we collect your car with a driver or flatbed and load it at the city edge before the night window opens.",
    ],
    watch: ["Delhi winter fog in December–January", "Monsoon rain between Surat and Mumbai from June to September", "Heavy freight traffic around Vadodara and Surat"],
    best: "October to March, outside the worst fog weeks.",
  },
  "Delhi|Pune": {
    origin: "Pune",
    road: "the old Mumbai–Agra highway, or NH 48 via Gujarat",
    via: ["Nashik", "Dhule", "Indore", "Gwalior", "Agra"],
    notes: [
      "Delhi to Pune usually runs through central India on the old Mumbai–Agra highway via Nashik, Indore and Gwalior; some carriers go the western way through Gujarat and Rajasthan instead. Either way it’s roughly 1,450 km.",
      "It’s a popular route for families relocating between the NCR and Pune’s IT parks, so carriers fill quickly at month-ends. Booking a week ahead helps.",
    ],
    watch: ["Winter fog on the northern section", "Ghat sections near Nashik in the monsoon", "Month-end demand spikes"],
    best: "October to March.",
  },
  "Bengaluru|Chennai": {
    origin: "Bengaluru",
    road: "NH 48",
    via: ["Hosur", "Krishnagiri", "Vellore", "Sriperumbudur"],
    notes: [
      "A short, busy industrial corridor between Bengaluru and Chennai via Hosur and Vellore. Many cars on this route belong to people moving between the two cities’ IT and auto-manufacturing hubs.",
      "With frequent departures, cars on this route are often delivered within two days of pickup.",
    ],
    watch: ["Hosur border traffic at peak hours", "Chennai’s northeast monsoon rain in October–December"],
    best: "Good all year; allow a little extra time in November.",
  },
  "Hyderabad|Pune": {
    origin: "Pune",
    road: "NH 65",
    via: ["Solapur", "Umarga", "Zaheerabad"],
    notes: [
      "Pune and Hyderabad are linked by NH 65 through Solapur. It’s a mostly flat, steady route across the Deccan, and a common one for people switching between the two cities’ tech jobs.",
      "Distances are moderate, so this is one of the routes where a single-car carrier can make sense if your dates are tight.",
    ],
    watch: ["Truck traffic around Solapur", "Summer heat in April–May"],
    best: "Good all year.",
  },
  "Mumbai|Pune": {
    origin: "Mumbai",
    road: "the Mumbai–Pune Expressway",
    via: ["Lonavala", "Khandala ghat"],
    notes: [
      "At about 150 km this is our shortest busy route. Many people ask whether it’s worth a carrier at all. If you’re short on time, own a premium car or don’t want to drive the ghat in the monsoon, it is, and we often use a single-car carrier so you don’t wait for a full load.",
      "Mumbai pickups are usually by driver or flatbed from your building, because most housing societies can’t fit a carrier at the gate.",
    ],
    watch: ["Monsoon fog and landslide closures on the ghat section", "Weekend traffic around Lonavala"],
    best: "Any time; expect slower ghat traffic from June to September.",
  },
  "Bengaluru|Kolkata": {
    origin: "Kolkata",
    road: "NH 16 along the east coast and NH 48 / NH 44 inland",
    via: ["Kharagpur", "Balasore", "Bhubaneswar", "Visakhapatnam", "Vijayawada", "Chennai or Kurnool"],
    notes: [
      "Kolkata to Bengaluru is a long east-coast run of roughly 1,900 km. Carriers follow NH 16 along the Bay of Bengal through Odisha and Andhra Pradesh, then cut inland to Bengaluru.",
      "Our strong Odisha network helps on this route: carriers stop at our Bhubaneswar hub, which keeps the journey moving.",
    ],
    watch: ["Cyclone warnings on the east coast in October–December", "Puja season demand out of Kolkata", "Heavy rain in coastal Andhra in the monsoon"],
    best: "January to April.",
  },
  "Delhi|Kolkata": {
    origin: "Delhi",
    road: "NH 19, the old Grand Trunk Road",
    via: ["Agra", "Kanpur", "Prayagraj", "Varanasi", "Dhanbad", "Durgapur"],
    notes: [
      "Delhi to Kolkata follows the historic Grand Trunk Road, now NH 19, across Uttar Pradesh, Bihar, Jharkhand and West Bengal. It’s a major freight corridor with regular carrier departures.",
      "Carriers often stop at Durgapur on the way into Kolkata, where we also run pickups and deliveries.",
    ],
    watch: ["Dense winter fog across the Gangetic plain in December–January", "Festival traffic around Chhath and Durga Puja"],
    best: "February to April and October.",
  },
  "Hyderabad|Mumbai": {
    origin: "Mumbai",
    road: "the Mumbai–Pune Expressway and NH 65",
    via: ["Pune", "Solapur", "Zaheerabad"],
    notes: [
      "Most Mumbai–Hyderabad carriers go via Pune and then NH 65 through Solapur. It’s a medium-distance route that usually takes three to four days door to door.",
      "Starting from Mumbai, pickup is by driver or flatbed from your building to our loading yard.",
    ],
    watch: ["Monsoon traffic on the ghat section", "Solapur truck traffic"],
    best: "October to May.",
  },
  "Ahmedabad|Mumbai": {
    origin: "Ahmedabad",
    road: "NH 48",
    via: ["Vadodara", "Bharuch", "Surat", "Vapi"],
    notes: [
      "One of western India’s busiest freight corridors, through Gujarat’s industrial belt. The distance is modest, and carriers run frequently.",
      "Ahmedabad customers are often moving for business or family. Mumbai customers usually need a driver pickup from a housing society.",
    ],
    watch: ["Heavy truck traffic around Vapi, Surat and Bharuch", "Monsoon rain in south Gujarat and Mumbai from June to September"],
    best: "October to May.",
  },
  "Delhi|Hyderabad": {
    origin: "Delhi",
    road: "NH 44",
    via: ["Agra", "Gwalior", "Jhansi", "Sagar", "Nagpur", "Adilabad"],
    notes: [
      "A long north–south run on NH 44 through the heart of India, with Nagpur as the halfway hub. Carriers on this route usually continue to Bengaluru, which keeps departures frequent.",
    ],
    watch: ["Winter fog north of Gwalior", "Summer heat through Madhya Pradesh and Telangana in May"],
    best: "October to March.",
  },
  "Chennai|Delhi": {
    origin: "Delhi",
    road: "NH 44, NH 65 and NH 16 via Hyderabad",
    via: ["Agra", "Gwalior", "Nagpur", "Hyderabad", "Vijayawada", "Nellore"],
    notes: [
      "At well over 2,000 km, this is one of our longest regular routes. Carriers run south on NH 44, then turn towards the east coast for Chennai.",
      "With a journey this long, we recommend flying and letting the car follow. It also saves thousands of kilometres on your odometer.",
    ],
    watch: ["Fog in the north in winter", "Northeast monsoon rain around Chennai in October–December"],
    best: "February to April.",
  },
  "Chennai|Hyderabad": {
    origin: "Hyderabad",
    road: "NH 65 and NH 16 via Vijayawada",
    via: ["Suryapet", "Vijayawada", "Ongole", "Nellore"],
    notes: [
      "Hyderabad to Chennai runs east to Vijayawada and then down the coastal NH 16. It’s a medium-distance route with regular carriers.",
    ],
    watch: ["Coastal rain and cyclone warnings in October–December", "Vijayawada city traffic"],
    best: "January to May.",
  },
  "Delhi|Jaipur": {
    origin: "Delhi",
    road: "NH 48",
    via: ["Gurugram", "Manesar", "Neemrana", "Behror", "Shahpura"],
    notes: [
      "A short, busy run from Delhi NCR to the Pink City. At under 300 km, cars on this route are often delivered the next day.",
      "Gurugram and Manesar pickups are straightforward because they’re already on the highway side of NCR.",
    ],
    watch: ["Kherki Daula and Manesar traffic", "Winter fog in the early mornings"],
    best: "Any time; avoid peak fog mornings in January.",
  },
  "Chandigarh|Delhi": {
    origin: "Delhi",
    road: "NH 44",
    via: ["Sonipat", "Panipat", "Karnal", "Kurukshetra", "Ambala"],
    notes: [
      "Delhi to Chandigarh is a short, fast run up NH 44 through Haryana. It’s a popular route for families moving between NCR and the Tricity (Chandigarh, Mohali and Panchkula).",
    ],
    watch: ["Winter fog in December–January", "Weekend traffic around Murthal and Karnal"],
    best: "Any time.",
  },
  "Delhi|Lucknow": {
    origin: "Delhi",
    road: "the Yamuna Expressway and Agra–Lucknow Expressway",
    via: ["Greater Noida", "Agra", "Etawah", "Kannauj"],
    notes: [
      "Two expressways make Delhi to Lucknow a smooth, predictable route of about 550 km. It’s a common move for government and private-sector transfers.",
    ],
    watch: ["Dense winter fog on the expressways", "Summer heat in May–June"],
    best: "February to April and October–November.",
  },
  "Bhubaneswar|Kolkata": {
    origin: "Bhubaneswar",
    road: "NH 16",
    via: ["Cuttack", "Balasore", "Kharagpur"],
    notes: [
      "Our home turf. Bhubaneswar to Kolkata runs up NH 16 along the coast through Cuttack and Balasore, places where CarFlit has its own teams. That means quicker pickups and frequent carriers in both directions.",
      "Many customers on this route are moving for PSU, government or private-sector jobs, or between family homes in Odisha and Bengal.",
    ],
    watch: ["Cyclone warnings around May and in October–November", "Durga Puja demand in September–October"],
    best: "December to April.",
  },
  "Bengaluru|Kochi": {
    origin: "Bengaluru",
    road: "NH 44 / NH 544 via the Palakkad gap",
    via: ["Hosur", "Krishnagiri", "Salem", "Coimbatore", "Palakkad", "Thrissur"],
    notes: [
      "Bengaluru to Kochi runs south through Tamil Nadu and enters Kerala through the Palakkad gap in the Western Ghats. It’s a popular route for Keralites working in Bengaluru.",
      "Kerala’s monsoon is the main thing to plan for. Cars travel under waterproof covers, or on an enclosed carrier if you prefer.",
    ],
    watch: ["Heavy rain in Kerala from June to September", "Coimbatore and Palakkad traffic"],
    best: "December to April.",
  },
  "Guwahati|Kolkata": {
    origin: "Kolkata",
    road: "NH 12 and NH 27 via Siliguri",
    via: ["Krishnanagar", "Malda", "Siliguri", "Cooch Behar", "Bongaigaon"],
    notes: [
      "Every road route into the Northeast passes through the narrow Siliguri corridor. Kolkata to Guwahati is about 1,000 km and usually takes four to five days.",
      "Plan around the monsoon: landslides and heavy rain between June and September can hold carriers for a day.",
    ],
    watch: ["Monsoon landslides and flooding", "Traffic around Siliguri"],
    best: "October to April.",
  },
  "Chennai|Mumbai": {
    origin: "Mumbai",
    road: "NH 48 via Pune and Bengaluru",
    via: ["Pune", "Kolhapur", "Belagavi", "Hubballi", "Bengaluru", "Krishnagiri", "Vellore"],
    notes: [
      "Mumbai to Chennai usually follows NH 48 the whole way, via Pune and Bengaluru, for about 1,330 km. Carriers often use Bengaluru as a hub stop.",
    ],
    watch: ["Western Ghats monsoon delays", "Chennai rain in October–December"],
    best: "January to May.",
  },
  "Bhubaneswar|Visakhapatnam": {
    origin: "Bhubaneswar",
    road: "NH 16",
    via: ["Khurda", "Berhampur", "Ichchapuram", "Srikakulam", "Vizianagaram"],
    notes: [
      "Bhubaneswar to Vizag runs south down the coastal NH 16, past Chilika Lake and Berhampur into Andhra Pradesh. It’s a short route served by our Odisha network, so pickups are quick.",
    ],
    watch: ["Cyclone season on the coast, October–December", "Monsoon rain from June to September"],
    best: "January to May.",
  },
  "Hyderabad|Visakhapatnam": {
    origin: "Hyderabad",
    road: "NH 65 and NH 16 via Vijayawada",
    via: ["Suryapet", "Vijayawada", "Eluru", "Rajahmundry"],
    notes: [
      "A popular route between Telangana’s capital and Andhra Pradesh’s biggest port city. Many customers are on steel plant, Navy or port transfers.",
    ],
    watch: ["Coastal cyclone warnings in October–December", "Godavari bridge traffic at Rajahmundry"],
    best: "January to May.",
  },
};

/** Returns the corridor notes for a route (via towns in travel order), or null. */
export function corridorFor(from, to) {
  const c = CORRIDORS[[from, to].sort().join("|")];
  if (!c) return null;
  return { ...c, via: c.origin === from ? c.via : [...c.via].reverse() };
}
