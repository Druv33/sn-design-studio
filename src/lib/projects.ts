import { CLIENT_PROJECTS } from "./projects-client";
import { UPDATE_PROJECTS } from "./projects-update";
import livingWavy from "@/assets/projects/living-wavy-ring-chandelier.jpg.asset.json";
import livingArched from "@/assets/projects/living-arched-brass-partition.jpg.asset.json";
import diningNiches from "@/assets/projects/dining-arched-niches-rattan-pendants.jpg.asset.json";
import diningOnyx from "@/assets/projects/dining-onyx-table-crockery.jpg.asset.json";
import loungeMedallion from "@/assets/projects/lounge-backlit-botanical-medallion.jpg.asset.json";
import loungeReading from "@/assets/projects/lounge-blush-sofa-reading-nook.jpg.asset.json";
import breakfastBar from "@/assets/projects/breakfast-bar-fluted-oak.jpg.asset.json";
import kitchenTaupe from "@/assets/projects/kitchen-taupe-fluted-copper.jpg.asset.json";
import kitchenBeige from "@/assets/projects/kitchen-beige-bronze-glass.jpg.asset.json";
import crockery from "@/assets/projects/crockery-unit-sage-glass.jpg.asset.json";
import bedroomPalm from "@/assets/projects/bedroom-palm-mural-gallery-wall.jpg.asset.json";
import bedroomPalmWide from "@/assets/projects/bedroom-palm-mural-wide.jpg.asset.json";
import bedroomStone from "@/assets/projects/bedroom-stone-wall-mirror-niche.jpg.asset.json";
import bedroomPastel from "@/assets/projects/bedroom-pastel-arch-wardrobe.jpg.asset.json";
import kidsRoom from "@/assets/projects/kids-room-safari-wardrobe-study.jpg.asset.json";
import foyerSage from "@/assets/projects/foyer-sage-neoclassical-door.jpg.asset.json";
import pooja from "@/assets/projects/pooja-unit-fluted-glass.jpg.asset.json";
import passage from "@/assets/projects/passage-sculpted-fluted-columns.jpg.asset.json";

export const CATEGORIES = [
  "All Projects",
  "Living & Dining",
  "Modular Kitchens",
  "Bedrooms",
  "Mandir & Foyers",
  "Commercial",
] as const;

export type Category = Exclude<(typeof CATEGORIES)[number], "All Projects">;

export type Project = {
  id: string;
  title: string;
  category: Category;
  material: string;
  image: string;
  alt: string;
  /** Layout weight in the portfolio grid */
  size: "tall" | "wide" | "regular";
  story: string;
  highlights: string[];
  palette: string[];
};

const BASE_PROJECTS: Project[] = [
  {
    id: "sage-ring-living",
    title: "The Sage Ring Living",
    category: "Living & Dining",
    material: "Oak Veneer Wall & Sculptural Ring Light",
    image: livingWavy.url,
    alt: "Living room with sage bouclé sofas, an organic black ring chandelier and an oak veneer TV wall",
    size: "tall",
    story:
      "A soft, sociable living room built around curved sage bouclé seating, a hand-drawn ring light and a floating oak veneer media wall framed in fine fluting.",
    highlights: [
      "Free-form suspended ring light with concealed driver",
      "Oak veneer TV wall floating over fluted panelling",
      "Curved bouclé seating zoned around a sculptural rug",
    ],
    palette: ["Oak Veneer", "Sage Bouclé", "Matte Black", "Limewash Plaster"],
  },
  {
    id: "brass-arch-living",
    title: "Arched Brass Living–Dining",
    category: "Living & Dining",
    material: "Curved Plaster Pillar & Brass Partition",
    image: livingArched.url,
    alt: "Living and dining area separated by a curved plaster pillar and an arched brass-framed glass partition",
    size: "regular",
    story:
      "A structural column softened into a curved plaster pillar, paired with an arched brass partition that divides living and dining without breaking the light.",
    highlights: [
      "Rounded plaster column wrap",
      "Slim arched brass & glass partition",
      "Layered ceiling rings with warm cove light",
    ],
    palette: ["Brushed Brass", "Lime Plaster", "Ivory Bouclé", "Italian Marble"],
  },
  {
    id: "arched-niche-dining",
    title: "Gallery Niche Dining",
    category: "Living & Dining",
    material: "Arched Display Niches & Rattan Pendants",
    image: diningNiches.url,
    alt: "Dining area with arched wall niches, sculptural rattan pendant lights and a sage cloud armchair",
    size: "wide",
    story:
      "Sculpted arched niches turn the dining wall into a curated gallery, crowned by woven rattan wave pendants and anchored by a sage cloud lounge chair.",
    highlights: [
      "Built-in arched display niches with hidden lighting",
      "Woven rattan wave pendants",
      "Soft-edged dining layout for daily family use",
    ],
    palette: ["Rattan", "Warm Plaster", "Sage Bouclé", "Smoked Oak"],
  },
  {
    id: "onyx-dining",
    title: "Onyx Breakfast Dining",
    category: "Living & Dining",
    material: "Onyx Top on Fluted Wood Base",
    image: diningOnyx.url,
    alt: "Bright dining table with an onyx top and fluted wooden base beside a walnut crockery unit",
    size: "regular",
    story:
      "A light-filled dining corner with a translucent onyx-look table on a fluted timber base, flanked by a walnut and glass crockery unit.",
    highlights: [
      "Fluted solid-wood table base",
      "Walnut crockery unit with lit glass display",
      "Sheer drapery for soft daylight",
    ],
    palette: ["Onyx", "Walnut", "Ivory", "Sheer Linen"],
  },
  {
    id: "botanical-lounge",
    title: "Botanical Moon Lounge",
    category: "Living & Dining",
    material: "Backlit Botanical Medallion Wall",
    image: loungeMedallion.url,
    alt: "Warm blush lounge with a backlit circular botanical artwork set into a timber and plaster wall",
    size: "tall",
    story:
      "A calm blush lounge where a backlit botanical medallion glows like a moon against vertical timber and plaster — the room's quiet centrepiece.",
    highlights: [
      "Backlit circular botanical panel",
      "Vertical timber slat feature wall",
      "Blush three-seater with marble side table",
    ],
    palette: ["Blush Velvet", "Teak Slats", "Backlit Acrylic", "White Marble"],
  },
  {
    id: "reading-nook",
    title: "Blush Reading Lounge",
    category: "Living & Dining",
    material: "Soft Upholstery & Sculpted Floor Lamp",
    image: loungeReading.url,
    alt: "A woman reading on a blush sofa with a woven throw beside a white sculpted floor lamp",
    size: "regular",
    story:
      "A corner made for slow afternoons — deep blush upholstery, a sculpted brass-and-white floor lamp and layered textiles in soft daylight.",
    highlights: ["Deep-seat custom sofa", "Brass & ivory floor lamp", "Layered sheers and blackout drapes"],
    palette: ["Blush Linen", "Brass", "Ivory", "Woven Cotton"],
  },
  {
    id: "fluted-breakfast-bar",
    title: "Open-Plan Fluted Breakfast Bar",
    category: "Living & Dining",
    material: "Fluted Teak Counter & Track Lighting",
    image: breakfastBar.url,
    alt: "Open-plan breakfast bar in fluted teak with amber glass pendants and swivel bar stools",
    size: "tall",
    story:
      "A fluted teak breakfast counter links kitchen and living, framed by a waffle-grid timber canopy, amber glass pendants and black track lighting.",
    highlights: [
      "Fluted teak breakfast counter",
      "Waffle-grid timber canopy over TV unit",
      "Magnetic track lighting in matte black",
    ],
    palette: ["Teak", "Statuario Marble", "Amber Glass", "Matte Black"],
  },
  {
    id: "taupe-kitchen",
    title: "Taupe Fluted Modular Kitchen",
    category: "Modular Kitchens",
    material: "Fluted Shutters, Copper Handles & Granite",
    image: kitchenTaupe.url,
    alt: "Taupe modular kitchen with fluted upper shutters, rose-copper bar handles and a dark granite counter",
    size: "tall",
    story:
      "A greige modular kitchen with fluted upper shutters, shaker-profile drawers and rose-copper bar handles over a honed dark granite counter.",
    highlights: [
      "Fluted upper shutters with profile LED strip",
      "Soft-close shaker drawers with copper bar pulls",
      "Black mirror backsplash return",
    ],
    palette: ["Greige Matte", "Rose Copper", "Dark Granite", "Black Mirror"],
  },
  {
    id: "beige-kitchen",
    title: "Bronze Glass Linear Kitchen",
    category: "Modular Kitchens",
    material: "Tinted Bronze Glass & Linear Lighting",
    image: kitchenBeige.url,
    alt: "Sleek beige modular kitchen with tinted bronze glass upper cabinets and linear ceiling lights",
    size: "regular",
    story:
      "Handle-less beige cabinetry, tinted bronze glass uppers and linear ceiling lighting give this kitchen a quiet, gallery-like precision.",
    highlights: [
      "Handle-less profile shutters",
      "Tinted bronze glass display uppers",
      "Recessed linear ceiling lights",
    ],
    palette: ["Sand Lacquer", "Bronze Glass", "Quartz", "Walnut"],
  },
  {
    id: "sage-crockery",
    title: "Walnut & Sage Crockery Unit",
    category: "Modular Kitchens",
    material: "Walnut Veneer & Sage Tinted Glass",
    image: crockery.url,
    alt: "Crockery unit with walnut upper cabinets, an open lit shelf and tall sage-tinted glass doors",
    size: "regular",
    story:
      "A dining-side crockery unit pairing warm walnut uppers with tall sage-tinted glass, a lit open shelf and a soft grey lacquer base.",
    highlights: ["Profile-lit open display shelf", "Aluminium-framed sage glass shutters", "Push-to-open lacquer base"],
    palette: ["Walnut", "Sage Glass", "Grey Lacquer", "Quartz"],
  },
  {
    id: "palm-bedroom",
    title: "Tropical Palm Master Suite",
    category: "Bedrooms",
    material: "Arched Palm Mural & Tan Leather Headboard",
    image: bedroomPalm.url,
    alt: "Master bedroom with an arched tropical palm mural, tan leather headboard and framed travel gallery wall",
    size: "tall",
    story:
      "A master suite framed by an arched tropical palm mural, a tan leather headboard and a moulded gallery wall holding the family's travel memories.",
    highlights: [
      "Arched mural frame in fine moulding",
      "Tan leather upholstered headboard",
      "Moulded panel gallery wall",
    ],
    palette: ["Tan Leather", "Palm Mural", "Teak", "Ivory Moulding"],
  },
  {
    id: "palm-bedroom-wide",
    title: "Palm Suite — Mirror Niche",
    category: "Bedrooms",
    material: "Full-Height Mirror & Display Niche",
    image: bedroomPalmWide.url,
    alt: "Master bedroom with palm mural, tan leather headboard and a tall arched mirror beside display shelves",
    size: "regular",
    story:
      "The same suite opens to a full-height arched mirror and a lit teak display niche — practical dressing space folded into the architecture.",
    highlights: ["Full-height arched mirror", "Lit teak display niche", "Concealed AC bulkhead"],
    palette: ["Teak", "Tan Leather", "Mirror", "Ivory"],
  },
  {
    id: "stone-bedroom",
    title: "Stone Texture Guest Bedroom",
    category: "Bedrooms",
    material: "Stone-Textured Wall & Vertical Mirror Niche",
    image: bedroomStone.url,
    alt: "Bedroom with a stone-textured accent wall, blush headboard and a full-height vertical mirror niche",
    size: "tall",
    story:
      "A stone-textured feature wall and blush headboard sit beside a slim full-height mirror niche wrapped in warm timber.",
    highlights: ["Large-format stone texture wall", "Timber-wrapped vertical mirror niche", "Floating bedside drawers"],
    palette: ["Stone Texture", "Blush", "Teak", "Ivory"],
  },
  {
    id: "pastel-bedroom",
    title: "Pastel Arch Wardrobe Bedroom",
    category: "Bedrooms",
    material: "Curved-Arch Wardrobe & Botanical Wall",
    image: bedroomPastel.url,
    alt: "Pastel bedroom with a taupe wardrobe featuring curved arch inlays, a glass display and a botanical wall",
    size: "regular",
    story:
      "Taupe wardrobes with curved arch inlays, a gold-framed glass display and a hand-painted botanical wall bring quiet romance to this bedroom.",
    highlights: ["Arch-inlay wardrobe shutters", "Gold-framed glass display", "Botanical wall panel"],
    palette: ["Taupe Lacquer", "Champagne Gold", "Blush", "Botanical Print"],
  },
  {
    id: "kids-room",
    title: "Safari Kids' Study Room",
    category: "Bedrooms",
    material: "Curved Walnut Wardrobe & Built-In Desk",
    image: kidsRoom.url,
    alt: "Kids bedroom with tall safari-print arched wardrobe doors, walnut frame and a built-in study desk",
    size: "tall",
    story:
      "A bespoke kids' room with safari-print arched wardrobe doors, warm walnut edging and a built-in study desk that grows with the child.",
    highlights: ["Arched safari-print wardrobe doors", "Built-in study desk & shelf", "Fluted lower shutters"],
    palette: ["Walnut", "Safari Print", "Ivory Flutes", "Soft Grey"],
  },
  {
    id: "mehta-foyer",
    title: "Mehta Residence Foyer",
    category: "Mandir & Foyers",
    material: "Sage Neoclassical Door & Pebble Panelling",
    image: foyerSage.url,
    alt: "Entrance foyer with a sage neoclassical carved door, pebble-shaped wall panelling and a matching shoe console",
    size: "tall",
    story:
      "For the Mehta family's B-903 home: a sage neoclassical door with a carved rosette and lattice glass, pebble-form wall panelling inlaid with copper, and a matching shoe console.",
    highlights: [
      "Carved rosette sage entrance door",
      "Pebble wall panels with copper inlay",
      "Matching sage shoe console with arch detail",
    ],
    palette: ["Sage Duco", "Copper Inlay", "Ivory Panels", "Antique Brass"],
  },
  {
    id: "pooja-unit",
    title: "Glowing Arch Pooja Unit",
    category: "Mandir & Foyers",
    material: "Fluted Glass Doors & Backlit Altar",
    image: pooja.url,
    alt: "Wooden pooja unit with fluted glass doors, brass bells and a circular backlit altar",
    size: "regular",
    story:
      "A contemporary mandir in warm oak with fluted glass doors and brass bells, opening to a fluted arch and a circular backlit altar.",
    highlights: ["Fluted glass doors with brass bells", "Circular backlit altar", "Concealed storage drawers"],
    palette: ["Oak", "Fluted Glass", "Brass Bells", "Ivory Corian"],
  },
  {
    id: "column-passage",
    title: "Sculpted Column Passage",
    category: "Mandir & Foyers",
    material: "Fluted Plaster Columns",
    image: passage.url,
    alt: "Passage framed by sculpted rounded plaster columns opening to a sage door",
    size: "regular",
    story:
      "Rounded plaster columns frame the passage like a gallery entrance, drawing the eye toward a soft sage door beyond.",
    highlights: ["Sculpted rounded plaster columns", "Low fluted bench", "Marble flooring continuity"],
    palette: ["Lime Plaster", "Sage", "Marble", "Ivory"],
  },
];

export const PROJECTS: Project[] = [...UPDATE_PROJECTS.filter((p) => p.category === "Commercial"), ...BASE_PROJECTS, ...CLIENT_PROJECTS, ...UPDATE_PROJECTS.filter((p) => p.category !== "Commercial")];
