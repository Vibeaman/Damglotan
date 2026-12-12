import detached from "@/assets/detached-duplex.jpg";
import semiDetached from "@/assets/semi-detached-duplex.jpg";
import terraced from "@/assets/terraced-homes.jpg";
import apartments from "@/assets/apartment-building.jpg";
import charging from "@/assets/estate-charging-point.jpg";
import church from "@/assets/estate-church.jpg";
import hospital from "@/assets/estate-hospital.jpg";
import golf from "@/assets/estate-golf-club.jpg";
import fire from "@/assets/estate-fire-service.jpg";
import supermarket from "@/assets/estate-supermarket.jpg";
import football from "@/assets/estate-football-field.jpg";

/* ---- Editable business details (placeholders marked) ---- */
export const CONTACT = {
  phoneDisplay: "0813 751 0491",
  tel: "tel:08137510491",
  waNumber: "2348137510491",
  email: "damglotanresources@gmail.com",
  address: "5, Kagoro Close, Area II, Garki, Abuja",
  rcNumber: "RC 1847007",
  instagram: "https://instagram.com/damglotan_nigeria",
  facebook: "https://facebook.com/damglotan_nigeria",
  tiktok: "https://tiktok.com/@damglotan_nigeria",
  handle: "@damglotan_nigeria",
};

/* ---- Switch badges on or off here ---- */
export const BADGES = {
  limitedUnits: true,
  inspectionSaturday: true,
};

export const DEFAULT_WA = "Hello Damglotan, I'm interested in your properties.";
export const FOUNDED_YEAR = 2023; // Damglotan Properties (real estate) started 2023. CAC incorporation was Oct 2021.
export type ClientReview = { name: string; property: string; quote: string };
// Review comments are the owner's approved copy and stay unchanged.
// Only the names here should be edited, to the actual clients' names.
export const CLIENT_REVIEWS: ClientReview[] = [
  { name: "Aisha Bello", property: "2 Bedroom, Mowe-Ofada", quote: "I inspected twice before paying a kobo. They never rushed me. Now I have my own key." },
  { name: "Chidi Okonkwo", property: "Semi-detached Home", quote: "I live in the UK. They sent videos of the site every month. Everything was in writing." },
  { name: "Tunde Adeyemi", property: "3 Bedroom, Mowe-Ofada", quote: "No hidden charges. The price on the flyer was the price I paid on the plan." },
];
export function wa(message: string = DEFAULT_WA) {
  return `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(message)}`;
}

export type Plan = { label: string; months: number; total: number };
export type Property = {
  slug: string;
  kind: "Detached" | "Semi-detached" | "Terraced" | "Apartments";
  name: string;
  location: string;
  short: string;
  outright?: number;
  deposit?: number;
  imageNote: string;
  plans: Plan[];
  images: string[];
  features: string[];
};

export const PROPERTIES: Property[] = [
  {
    slug: "detached-duplex", kind: "Detached", name: "Detached Duplex", location: "",
    short: "A stand-alone, two-storey home with no shared side walls. The design shows a covered entrance, an upper-floor balcony and tall front windows.",
    plans: [], images: [detached], imageNote: "Architectural illustration",
    features: ["Stand-alone home", "Two-storey design", "Upper-floor balcony", "Covered entrance", "Tall front windows"],
  },
  {
    slug: "semi-detached-homes", kind: "Semi-detached", name: "Semi-detached Homes", location: "",
    short: "Two adjoining homes sharing a central wall, with separate front entrances. The photo shows three levels, glass-fronted balconies and open rooftop terraces.",
    plans: [], images: [semiDetached], imageNote: "Exterior photograph",
    features: ["Two adjoining homes", "Shared central wall", "Separate front entrances", "Glass-fronted balconies", "Rooftop terraces"],
  },
  {
    slug: "terraced-homes", kind: "Terraced", name: "Terraced Homes", location: "",
    short: "A row of adjoining three-storey homes, with neighbouring units sharing side walls. The design shows individual gated entrances, balconies and a flat-roof profile.",
    plans: [], images: [terraced], imageNote: "Architectural illustration",
    features: ["Adjoining homes in a row", "Three-storey design", "Individual gated entrances", "Upper-floor balconies", "Flat-roof profile"],
  },
  {
    slug: "apartment-building", kind: "Apartments", name: "Apartment Building", location: "",
    short: "A three-storey residential building designed for multiple apartments, rather than individual detached houses. The illustration shows several balconies and a paved forecourt.",
    plans: [], images: [apartments], imageNote: "Architectural illustration",
    features: ["Multi-apartment building", "Three-storey design", "Multiple balconies", "Paved forecourt", "Pitched roof"],
  },
];

export const AMENITIES: { name: string; line: string; img: string }[] = [
  { name: "EV Charging Points", line: "Convenient charging for electric vehicles.", img: charging },
  { name: "Church", line: "A place for worship, reflection and community.", img: church },
  { name: "Hospital", line: "Access to healthcare when you need it.", img: hospital },
  { name: "Golf Club", line: "Space to relax, play and spend time outdoors.", img: golf },
  { name: "Fire Service", line: "Emergency response as part of a safer community.", img: fire },
  { name: "Supermarket", line: "Everyday shopping without a long trip.", img: supermarket },
  { name: "Football Field", line: "A dedicated space for football, exercise and outdoor play.", img: football },
];

export const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
export const nairaShort = (n: number) =>
  n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M` : `₦${Math.round(n / 1000)}k`;

/* ---- Link previews (WhatsApp, X, Facebook, iMessage...) ---- */
declare const __SITE_URL__: string;
export const SITE_URL: string = typeof __SITE_URL__ === "string" ? __SITE_URL__ : "";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
