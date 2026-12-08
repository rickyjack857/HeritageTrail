import { calculateBill, TAX_RATE } from "@/lib/calculation";
import { INDIA_REGIONS } from "@/data/india-destinations";
import heroMysorePalace from "@/assets/hero-mysore-palace.jpg";
import tajMahal from "@/assets/taj-mahal.jpg";
import brihadeeswararTemple from "@/assets/brihadeeswarar-temple.jpg";
import mehrangarhFort from "@/assets/mehrangarh-fort.jpg";
import hampiRuins from "@/assets/hampi-ruins.jpg";
import redFort from "@/assets/red-fort.jpg";
import sanchiStupa from "@/assets/sanchi-stupa.jpg";
import chettinadVillage from "@/assets/chettinad-village.jpg";
import chennaiMuseum from "@/assets/chennai-museum.jpg";

export const HERITAGE_CATEGORIES = [
  "Forts",
  "Museums",
  "Temples",
  "Monuments",
  "Cultural Villages",
  "Historical Buildings",
  "Natural & Cultural Landscapes",
] as const;

export type HeritageCategory = (typeof HERITAGE_CATEGORIES)[number];

export interface HeritageSite {
  slug: string;
  name: string;
  category: HeritageCategory;
  city: string;
  state: string;
  era: string;
  image: string;
  shortDescription: string;
  history: string;
  description: string;
  visitingHours: string;
  entryFee: string;
  mapsUrl: string;
  guidelines: string[];
  caption: string;
  featured?: boolean;
}

const FEATURED_COLLECTION: HeritageSite[] = [
  {
    slug: "mysore-palace",
    name: "Mysore Palace",
    category: "Historical Buildings",
    city: "Mysuru",
    state: "Karnataka",
    era: "1912 CE · Indo-Saracenic",
    image: heroMysorePalace,
    shortDescription:
      "A grand royal residence renowned for its Indo-Saracenic domes, stained glass ceilings, and luminous evening facade.",
    history:
      "Built as the official seat of the Wadiyar dynasty, the present Amba Vilas Palace was redesigned by Henry Irwin in 1912 after an earlier wooden structure burned down.",
    description:
      "Visitors walk through carved rosewood doors into ceremonial durbar halls, jewel-toned pavilions, and courtyards lined with hand-painted murals depicting Mysuru's royal heritage.",
    visitingHours: "10:00 AM – 5:30 PM daily (Sample timings)",
    entryFee: "₹100 Adults · ₹50 Students (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mysore+Palace+Mysuru+Karnataka",
    guidelines: [
      "Remove footwear at designated counters before entering interior halls.",
      "Follow photography restrictions inside ceremonial rooms.",
      "Keep palace gardens free of single-use plastics.",
    ],
    caption: "Mysore Palace glowing at dusk over its manicured royal gardens in Mysuru.",
    featured: true,
  },
  {
    slug: "taj-mahal",
    name: "Taj Mahal",
    category: "Monuments",
    city: "Agra",
    state: "Uttar Pradesh",
    era: "1632–1653 CE · Mughal",
    image: tajMahal,
    shortDescription:
      "An ivory-white marble mausoleum on the southern bank of the Yamuna, celebrated for symmetrical charbagh gardens.",
    history:
      "Commissioned in 1632 by Mughal Emperor Shah Jahan in memory of Mumtaz Mahal, the monument brings together Persian, Islamic, and Indian stone-inlay craftsmanship.",
    description:
      "Its translucent Makrana marble shifts tone with the sun from pale rose at dawn to warm gold at dusk, bordered by cypress avenues and reflecting pools.",
    visitingHours: "6:00 AM – 6:30 PM · Closed Fridays (Sample timings)",
    entryFee: "₹50 Domestic · ₹200 Mausoleum entry (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taj+Mahal+Agra+India",
    guidelines: [
      "Use battery-operated shuttles near the monument to protect the marble from emissions.",
      "Wear shoe covers provided before stepping onto the marble plinth.",
      "Avoid touching inlaid pietra dura carvings.",
    ],
    caption: "Sunrise reflection of the Taj Mahal along its marble water channel in Agra.",
    featured: true,
  },
  {
    slug: "brihadeeswarar-temple",
    name: "Brihadeeswarar Temple",
    category: "Temples",
    city: "Thanjavur",
    state: "Tamil Nadu",
    era: "1010 CE · Chola Dynasty",
    image: brihadeeswararTemple,
    shortDescription:
      "A monumental Chola granite temple crowned by one of the tallest stone vimanas in South India.",
    history:
      "Constructed by Emperor Rajaraja Chola I over a thousand years ago, this UNESCO World Heritage living temple showcases precision interlocking granite engineering.",
    description:
      "Inside the vast pillared prakaram stand epigraphic Tamil inscriptions, frescoes, bronze traditions, and a colossal monolithic Nandi facing the towering sanctum.",
    visitingHours: "6:00 AM – 12:30 PM & 4:00 PM – 8:30 PM (Sample timings)",
    entryFee: "Free entry · Optional guide pass (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Brihadeeswarar+Temple+Thanjavur+Tamil+Nadu",
    guidelines: [
      "Dress modestly and maintain silence near active prayer shrines.",
      "Do not lean on or trace ancient Tamil stone inscriptions.",
      "Support certified local guides and traditional artisans near the temple.",
    ],
    caption: "Golden afternoon light across the granite vimana of Brihadeeswarar Temple, Thanjavur.",
    featured: true,
  },
  {
    slug: "mehrangarh-fort",
    name: "Mehrangarh Fort",
    category: "Forts",
    city: "Jodhpur",
    state: "Rajasthan",
    era: "1459 CE · Rathore Dynasty",
    image: mehrangarhFort,
    shortDescription:
      "A dramatic sandstone fortress rising 120 metres above Jodhpur's historic blue lanes and desert horizon.",
    history:
      "Founded by Rao Jodha in 1459, Mehrangarh Fort expanded across centuries into a network of imposing gates, latticed sandstone palaces, and royal museums.",
    description:
      "Explore ornate courtyards like Phool Mahal and Moti Mahal, panoramic ramparts lined with historic cannons, and folk music performances celebrating Marwar craft.",
    visitingHours: "9:00 AM – 5:00 PM daily (Sample timings)",
    entryFee: "₹200 Adults · ₹100 Students (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mehrangarh+Fort+Jodhpur+Rajasthan",
    guidelines: [
      "Stay within marked walkways along high fort ramparts.",
      "Carry a reusable water bottle instead of disposable plastic.",
      "Respect local musicians and craftspeople inside the fort courtyards.",
    ],
    caption: "Sandstone walls of Mehrangarh Fort overlooking Jodhpur's blue rooftops.",
    featured: true,
  },
  {
    slug: "hampi-heritage-site",
    name: "Hampi Heritage Site",
    category: "Monuments",
    city: "Hampi",
    state: "Karnataka",
    era: "14th–16th Century · Vijayanagara",
    image: hampiRuins,
    shortDescription:
      "Carved stone chariots, temple bazaars, and royal enclosures scattered across surreal granite boulder valleys.",
    history:
      "Once the thriving capital of the Vijayanagara Empire, Hampi spanned riverbanks, terraced hills, and sacred centres famous across Asia for trade and architecture.",
    description:
      "Highlights include the Vittala Temple stone chariot, musical granite pillars, Lotus Mahal, and sunlit trails connecting centuries-old aqueducts and shrines.",
    visitingHours: "6:00 AM – 6:00 PM daily (Sample timings)",
    entryFee: "₹40 Domestic · ₹100 Combo pass (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vittala+Temple+Hampi+Karnataka",
    guidelines: [
      "Never climb on fragile carved pillars or the Vittala stone chariot.",
      "Use eco-friendly bicycles or electric buggies between ruins.",
      "Keep the Tungabhadra riverbanks clean and free of litter.",
    ],
    caption: "The Vijayanagara stone chariot framed by granite boulders at Hampi.",
    featured: true,
  },
  {
    slug: "red-fort",
    name: "Red Fort (Lal Qila)",
    category: "Forts",
    city: "New Delhi",
    state: "Delhi",
    era: "1638–1648 CE · Mughal",
    image: redFort,
    shortDescription:
      "Mighty red sandstone ramparts enclosing marble audience halls, gardens, and independence-era museums.",
    history:
      "Built by Emperor Shah Jahan when moving the Mughal capital to Shahjahanabad, the Red Fort later became an enduring national symbol of India's independence.",
    description:
      "Enter through the vaulted Lahori Gate bazaar into Diwan-i-Am, Rang Mahal, and curated galleries chronicling Indian history and architectural restoration.",
    visitingHours: "9:30 AM – 4:30 PM · Closed Mondays (Sample timings)",
    entryFee: "₹50 Adults · ₹35 Online demo pass (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Red+Fort+Delhi+India",
    guidelines: [
      "Follow queue and security rules at Lahori Gate.",
      "Do not scratch or write on historic sandstone walls.",
      "Use public metro transit to reduce congestion around Old Delhi.",
    ],
    caption: "Lahori Gate and manicured lawns of the Red Fort in morning light.",
    featured: true,
  },
  {
    slug: "sanchi-stupa",
    name: "Sanchi Stupa",
    category: "Monuments",
    city: "Sanchi",
    state: "Madhya Pradesh",
    era: "3rd Century BCE · Mauryan",
    image: sanchiStupa,
    shortDescription:
      "India's oldest surviving stone Buddhist stupa, renowned for its narrative sandstone torana gateways.",
    history:
      "Originally commissioned by Emperor Ashoka in the 3rd century BCE, the Great Stupa preserves early Buddhist art, Jataka carvings, and monastic pillars.",
    description:
      "Set atop a quiet wooded hilltop, the complex invites slow circumambulation along stone balustrades while studying intricate reliefs carved over two millennia ago.",
    visitingHours: "6:30 AM – 6:30 PM daily (Sample timings)",
    entryFee: "₹40 Adults · Free for children under 15 (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sanchi+Stupa+Madhya+Pradesh",
    guidelines: [
      "Maintain calm, quiet conduct throughout this sacred archaeological hilltop.",
      "Do not sit on or lean against the carved sandstone toranas.",
      "Carry all snack wrappers back to designated hilltop waste bins.",
    ],
    caption: "Intricately carved gateway and stone dome of the Great Stupa at Sanchi.",
  },
  {
    slug: "chettinad-heritage-village",
    name: "Chettinad Heritage Village",
    category: "Cultural Villages",
    city: "Karaikudi",
    state: "Tamil Nadu",
    era: "19th Century · Living Craft",
    image: chettinadVillage,
    shortDescription:
      "Living heritage lanes of Burma-teak mansions, handmade Athangudi floor tiles, and handloom cotton clusters.",
    history:
      "Built by seafaring Nattukottai Chettiar merchant families, villages like Kanadukathan and Athangudi preserve rainwater-harvesting courtyards and artisanal trades.",
    description:
      "Walk shaded pillared verandahs, watch artisans press sun-cured geometric cement tiles by hand, and experience regional culinary traditions kept alive by local families.",
    visitingHours: "9:00 AM – 5:30 PM daily (Sample timings)",
    entryFee: "₹50 Mansion courtyard entry (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kanadukathan+Chettinad+Tamil+Nadu",
    guidelines: [
      "Ask permission before entering private residential heritage mansions.",
      "Buy crafts directly from Athangudi tile makers and Karaikudi weavers.",
      "Avoid blocking narrow village lanes with large vehicles.",
    ],
    caption: "Sunlit Burma teak pillars and patterned Athangudi tiles in a Chettinad courtyard.",
  },
  {
    slug: "government-museum-chennai",
    name: "Government Museum, Chennai",
    category: "Museums",
    city: "Chennai",
    state: "Tamil Nadu",
    era: "1851 CE · Indo-Saracenic",
    image: chennaiMuseum,
    shortDescription:
      "One of India's oldest public museums, housing celebrated Chola bronzes inside red-brick Indo-Saracenic galleries.",
    history:
      "Established in 1851 at the historic Pantheon Complex in Egmore, the museum preserves Amaravati limestone sculptures, ancient coins, and South Indian bronze masterworks.",
    description:
      "Set under sprawling banyan trees, its interconnected heritage buildings include the Bronze Gallery, National Art Gallery, and architectural exhibits spanning millennia.",
    visitingHours: "9:30 AM – 5:00 PM · Closed Fridays (Sample timings)",
    entryFee: "₹50 Adults · ₹25 Students (Sample demo tariff)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Government+Museum+Egmore+Chennai",
    guidelines: [
      "Switch camera flash off inside sculpture and painting galleries.",
      "Keep bags checked at the entrance and never touch glass cases.",
      "Leave museum gardens as clean and peaceful as you found them.",
    ],
    caption: "Red-brick domes and banyan-shaded courtyard of the Government Museum, Chennai.",
  },
];

const additionalSites: HeritageSite[] = INDIA_REGIONS.flatMap((region) =>
  region.places.filter((place) => !FEATURED_COLLECTION.some((site) => site.name === place.name && site.state === region.state))
    .map((place) => {
      const category = HERITAGE_CATEGORIES.find((item) => item === place.category) ?? "Monuments";
      return {
        slug: `${place.name}-${region.state}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        name: place.name, city: place.city, state: region.state, category,
        era: "Indian Heritage", image: "",
        shortDescription: place.summary, history: place.summary,
        description: `Explore ${place.name} in ${place.city}, ${region.state}. Respect local customs and protected areas, and consult the destination authority before travelling.`,
        visitingHours: "Confirm current opening hours, seasonal access, and permit requirements with the local authority.",
        entryFee: "Check current entry fees and visitor eligibility with the destination authority; HeritageTrail does not issue admission tickets.",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.city} ${region.state} India`)}`,
        guidelines: [
          "Follow local dress codes, photography rules, and staff guidance.",
          "Stay on permitted paths, protect heritage and wildlife, and take litter back with you.",
          "Confirm any travel permits or access restrictions before visiting; support local guides and craftspeople.",
        ],
        caption: place.summary,
      };
    }),
);

export const HERITAGE_SITES: HeritageSite[] = [...FEATURED_COLLECTION, ...additionalSites];
export const HERITAGE_STATES = INDIA_REGIONS.map((region) => region.state).sort();

export interface BillingItem {
  id: string;
  label: string;
  price: number;
  note: string;
}

export const BILLING_ITEMS: BillingItem[] = [
  { id: "HT-01", label: "Adult Heritage Pass", price: 100, note: "Standard monument entry pass" },
  { id: "HT-02", label: "Student Heritage Pass", price: 50, note: "Valid with college or school ID" },
  { id: "HT-03", label: "Local Guide Service", price: 200, note: "Certified heritage storyteller" },
  { id: "HT-04", label: "Audio Guide Service", price: 30, note: "Self-paced multilingual handset" },
];

export const DEMO_GST_RATE = TAX_RATE;

export function calculateVisitBill(quantities: Record<string, number>) {
  return calculateBill(BILLING_ITEMS, quantities);
}

export const RESPONSIBLE_PRINCIPLES = [
  {
    number: "01",
    title: "Avoid Littering",
    summary: "Carry reusable bottles and dispose of waste strictly in designated bins to keep monuments spotless.",
  },
  {
    number: "02",
    title: "Respect Local Culture & Traditions",
    summary: "Follow dress codes at active temples, honour community customs, and seek consent before photographing residents.",
  },
  {
    number: "03",
    title: "Protect Historical Monuments",
    summary: "Never lean on delicate carvings, climb stone balustrades, or use flash photography on fragile murals.",
  },
  {
    number: "04",
    title: "Follow Site Rules",
    summary: "Observe visiting hours, restricted zones, footwear counters, and guidance from monument staff.",
  },
  {
    number: "05",
    title: "Prevent Heritage Damage",
    summary: "Do not write on walls, chip stones, or remove relics—every mark erases centuries of history.",
  },
  {
    number: "06",
    title: "Support Local Communities",
    summary: "Hire certified local guides, dine at regional eateries, and purchase handmade crafts directly from artisans.",
  },
];

export const TEAM_MEMBERS = [
  { name: "RAGHAV S", regNo: "26CJ035" },
  { name: "RICKY JACK IMMANUVEL R G", regNo: "26CJ036" },
  { name: "ROHAN R", regNo: "26CJ037" },
  { name: "SAMRIDDI S", regNo: "26CJ041" },
];

export const LAB_MILESTONES = [
  "Algorithms and computational thinking for heritage search and visit calculations.",
  "Flowcharts, pseudocode, and complexity analysis for portal workflows.",
  "User stories and acceptance criteria for responsible tourism discovery.",
  "Sprint tracking, form validation, billing calculation, and responsive portal assembly.",
];