import type { StaticImageData } from "next/image";
import rodsImg from "@/assets/renders/ptfe-rods-stack.webp";
import machinedImg from "@/assets/renders/machined-components.webp";
import sealingImg from "@/assets/renders/cat-sealing.webp";
import filledImg from "@/assets/renders/cat-filled.webp";
import advancedImg from "@/assets/renders/cat-advanced.webp";
import featSheetsImg from "@/assets/renders/feat-sheets.webp";
import featBushesImg from "@/assets/renders/feat-bushes.webp";
import featGasketsImg from "@/assets/renders/feat-gaskets.webp";
import rodsEndImg from "@/assets/renders/rods-endface.webp";
import rodsSingleImg from "@/assets/renders/rods-single.webp";
import img_tubes from "@/assets/renders/p-tubes.webp";
import img_pipes from "@/assets/renders/p-pipes.webp";
import img_films from "@/assets/renders/p-films.webp";
import img_tapes from "@/assets/renders/p-tapes.webp";
import img_powder from "@/assets/renders/p-powder.webp";
import img_sleeves from "@/assets/renders/p-sleeves.webp";
import img_bearings from "@/assets/renders/p-bearings.webp";
import img_rings from "@/assets/renders/p-rings.webp";
import img_pistonrings from "@/assets/renders/p-pistonrings.webp";
import img_orings from "@/assets/renders/p-orings.webp";
import img_packing from "@/assets/renders/p-packing.webp";
import img_washers from "@/assets/renders/p-washers.webp";
import img_skived from "@/assets/renders/ptfe-sheets-gaskets.webp";
import img_engineering from "@/assets/renders/engineering.webp";
import img_water from "@/assets/renders/ind-water.webp";
import img_pumps from "@/assets/renders/ind-pumps.webp";
import img_petrochem from "@/assets/renders/ind-petrochem.webp";
import rodsMouldedImg from "@/assets/renders/rods-moulded.webp";
import img_moulded_sheets from "@/assets/renders/p-moulded-sheets.webp";
import img_guide_rings from "@/assets/renders/p-guide-rings.webp";
import img_seals from "@/assets/renders/p-seals.webp";
import img_machined_gaskets from "@/assets/renders/p-machined-gaskets.webp";
import img_spacers from "@/assets/renders/p-spacers.webp";
import img_rollers from "@/assets/renders/p-rollers.webp";
import img_precision_parts from "@/assets/renders/p-precision-parts.webp";
import img_ring_gaskets from "@/assets/renders/p-ring-gaskets.webp";
import img_backup_rings from "@/assets/renders/p-backup-rings.webp";
import img_sealing_rings from "@/assets/renders/p-sealing-rings.webp";
import img_modified_ptfe from "@/assets/renders/p-modified-ptfe.webp";
import img_special_compounds from "@/assets/renders/p-special-compounds.webp";
import img_glass_filled from "@/assets/renders/p-glass-filled.webp";
import img_carbon_filled from "@/assets/renders/p-carbon-filled.webp";
import img_graphite_filled from "@/assets/renders/p-graphite-filled.webp";
import img_bronze_filled from "@/assets/renders/p-bronze-filled.webp";
import img_steel_filled from "@/assets/renders/p-steel-filled.webp";
import img_pfa from "@/assets/renders/p-pfa.webp";
import img_fep from "@/assets/renders/p-fep.webp";
import img_etfe from "@/assets/renders/p-etfe.webp";
import img_pvdf from "@/assets/renders/p-pvdf.webp";
import img_pctfe from "@/assets/renders/p-pctfe.webp";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type CategorySlug =
  | "ptfe-stock-shapes"
  | "machined-components"
  | "sealing-solutions"
  | "filled-ptfe-compounds"
  | "advanced-fluoropolymers";

export interface Category {
  slug: CategorySlug;
  index: string;
  name: string;
  short: string;
  description: string;
  image: StaticImageData;
}

export interface PropertyRow {
  property: string;
  standard?: string;
  unit: string;
  value: string;
}

export interface Grade {
  name: string;
  composition: string;
  character: string;
}

export interface DimensionRow {
  form: string;
  range: string;
  note?: string;
}

export interface ChemRow {
  medium: string;
  rating: "Excellent" | "Good" | "Limited" | "Not recommended";
  note?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  /** Short list used on cards and on template pages. */
  applications: string[];
  featured?: boolean;
  image?: StaticImageData;
  gallery?: { src: StaticImageData; alt: string }[];
  /** Full technical content — only fully written products carry it. */
  detail?: {
    overview: string[];
    features: { title: string; text: string }[];
    properties: PropertyRow[];
    grades: Grade[];
    dimensions: DimensionRow[];
    applicationsLong: { sector: string; uses: string }[];
    chemical: ChemRow[];
    chemicalNote: string;
    temperature: { min: string; max: string; note: string };
    related: string[];
  };
}

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const categories: Category[] = [
  {
    slug: "ptfe-stock-shapes",
    index: "01",
    name: "PTFE Raw Material & Stock Shapes",
    short: "PTFE Stock Shapes",
    description:
      "Sheets, rods, tubes, films, tapes and powders in virgin and filled grades — the starting point for machined and fabricated parts.",
    image: rodsImg,
  },
  {
    slug: "machined-components",
    index: "02",
    name: "Precision Machined PTFE Components",
    short: "Machined Components",
    description:
      "Bushes, bearings, rings, seats and custom CNC parts machined from PTFE stock to customer drawings.",
    image: machinedImg,
  },
  {
    slug: "sealing-solutions",
    index: "03",
    name: "PTFE Sealing Solutions",
    short: "Sealing Solutions",
    description:
      "Gaskets, envelope gaskets, O-rings, packings, diaphragms, bellows and expansion joints for aggressive media.",
    image: sealingImg,
  },
  {
    slug: "filled-ptfe-compounds",
    index: "04",
    name: "Filled PTFE Compounds",
    short: "Filled PTFE",
    description:
      "Glass, carbon, graphite, bronze and stainless-steel filled PTFE for improved wear, creep and thermal performance.",
    image: filledImg,
  },
  {
    slug: "advanced-fluoropolymers",
    index: "05",
    name: "Advanced Fluoropolymers",
    short: "Advanced Fluoropolymers",
    description:
      "PFA, FEP, ETFE, PVDF and PCTFE for melt-processable, high-purity and cryogenic requirements.",
    image: advancedImg,
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

const p = (
  slug: string,
  name: string,
  category: CategorySlug,
  summary: string,
  applications: string[],
  extra: Partial<Product> = {},
): Product => ({ slug, name, category, summary, applications, ...extra });

const ptfeRods: Product = {
  slug: "ptfe-rods",
  name: "PTFE Rods",
  category: "ptfe-stock-shapes",
  featured: true,
  image: rodsImg,
  gallery: [
    { src: rodsImg, alt: "Stack of white extruded PTFE rods in several diameters" },
    { src: rodsEndImg, alt: "Machined end face of a white PTFE rod" },
    { src: rodsSingleImg, alt: "Single extruded PTFE rod on brushed steel" },
    { src: rodsMouldedImg, alt: "Large-diameter compression-moulded PTFE rods" },
  ],
  summary:
    "Extruded and compression-moulded PTFE rods in virgin and filled grades — machining stock for bushes, seals, seats and insulators.",
  applications: ["Machining stock", "Bushes & bearings", "Valve seats", "Electrical insulators"],
  detail: {
    overview: [
      "PTFE rods are the most widely used stock shape for producing turned and milled fluoropolymer components. Extruded rods suit small and medium diameters in long lengths; compression-moulded rods cover larger diameters where low internal stress matters for precision machining.",
      "Virgin PTFE offers near-universal chemical resistance, a very low coefficient of friction and excellent dielectric properties across a wide temperature band. Filled grades trade a little chemical resistance for markedly better wear, creep and dimensional stability under load.",
    ],
    features: [
      {
        title: "Chemically inert",
        text: "Resistant to virtually all industrial acids, alkalis and solvents. Only molten alkali metals and elemental fluorine at elevated temperature attack it.",
      },
      {
        title: "Wide service temperature",
        text: "Typical continuous service from −200 °C to +260 °C without significant loss of properties.",
      },
      {
        title: "Low friction, non-stick",
        text: "One of the lowest coefficients of friction of any solid; surfaces resist adhesion and fouling.",
      },
      {
        title: "Electrical insulation",
        text: "Low dielectric constant and dissipation factor, stable over a wide frequency range.",
      },
      {
        title: "Machines cleanly",
        text: "Turns, mills and drills to fine tolerances with standard tooling; moulded rods minimise stress-related movement.",
      },
      {
        title: "Negligible water absorption",
        text: "Dimensions and properties remain stable in humid or wet service.",
      },
    ],
    properties: [
      { property: "Density", standard: "ASTM D792", unit: "g/cm³", value: "2.14 – 2.20" },
      { property: "Tensile strength", standard: "ASTM D4894", unit: "MPa", value: "20 – 35" },
      { property: "Elongation at break", standard: "ASTM D4894", unit: "%", value: "250 – 400" },
      { property: "Hardness", standard: "ASTM D2240", unit: "Shore D", value: "50 – 60" },
      { property: "Coefficient of friction (dynamic)", unit: "—", value: "0.05 – 0.10" },
      { property: "Melting point", unit: "°C", value: "≈ 327" },
      { property: "Continuous service temperature", unit: "°C", value: "−200 to +260" },
      { property: "Thermal conductivity", unit: "W/m·K", value: "≈ 0.25" },
      { property: "Coefficient of linear expansion (23–100 °C)", unit: "10⁻⁵/K", value: "10 – 13" },
      { property: "Dielectric constant (1 MHz)", standard: "ASTM D150", unit: "—", value: "≈ 2.1" },
      { property: "Volume resistivity", standard: "ASTM D257", unit: "Ω·cm", value: "> 10¹⁸" },
      { property: "Water absorption (24 h)", standard: "ASTM D570", unit: "%", value: "< 0.01" },
      { property: "Limiting oxygen index", standard: "ASTM D2863", unit: "%", value: "> 95" },
    ],
    grades: [
      { name: "Virgin PTFE", composition: "100% PTFE resin", character: "Maximum chemical resistance and dielectric performance; white." },
      { name: "Glass-filled PTFE", composition: "Typically 15% or 25% glass fibre", character: "Improved creep and wear resistance; not for HF or strong alkalis." },
      { name: "Carbon-filled PTFE", composition: "Typically 25% carbon", character: "High compressive strength and wear resistance; good thermal conductivity." },
      { name: "Graphite-filled PTFE", composition: "Typically 15% graphite", character: "Low friction against soft mating surfaces; good for dry running." },
      { name: "Bronze-filled PTFE", composition: "Typically 40% – 60% bronze", character: "Excellent creep resistance and heat dissipation; limited acid resistance." },
      { name: "Carbon-graphite PTFE", composition: "Carbon + graphite blend", character: "Balanced wear and friction for piston rings and dynamic seals." },
    ],
    dimensions: [
      { form: "Extruded rod — diameter", range: "Ø 3 mm – Ø 100 mm", note: "Indicative" },
      { form: "Extruded rod — length", range: "1,000 mm / 2,000 mm", note: "Indicative" },
      { form: "Moulded rod — diameter", range: "Ø 20 mm – Ø 600 mm", note: "Indicative" },
      { form: "Moulded rod — length", range: "100 mm – 300 mm", note: "Indicative" },
      { form: "Tolerances", range: "Supplied oversize for machining", note: "Confirm per order" },
      { form: "Custom sizes & cut lengths", range: "On request", note: "Share drawing or size" },
    ],
    applicationsLong: [
      { sector: "Chemical & process", uses: "Valve seats, pump components, liners and spacers in corrosive service." },
      { sector: "Mechanical engineering", uses: "Bushes, bearings, slide pads, guide and wear rings." },
      { sector: "Electrical & electronics", uses: "Insulators, terminal blocks, connector bodies and spacers." },
      { sector: "Oil & gas", uses: "Seal rings, back-up rings and seats for valves and actuators." },
      { sector: "Pharma & laboratory", uses: "Machined parts for lab equipment where inertness matters." },
      { sector: "Food & beverage", uses: "Non-stick machine parts — confirm grade compliance for food contact." },
    ],
    chemical: [
      { medium: "Mineral acids (incl. conc. sulphuric, nitric, hydrochloric)", rating: "Excellent" },
      { medium: "Hydrofluoric acid", rating: "Excellent", note: "Virgin PTFE; avoid glass-filled grades" },
      { medium: "Alkalis (caustic soda, ammonia)", rating: "Excellent", note: "Glass and bronze fillers may be attacked" },
      { medium: "Organic solvents, ketones, esters", rating: "Excellent" },
      { medium: "Oxidising agents", rating: "Excellent" },
      { medium: "Hydrocarbons, oils & fuels", rating: "Excellent" },
      { medium: "Molten alkali metals", rating: "Not recommended" },
      { medium: "Elemental fluorine / ClF₃ at elevated temperature", rating: "Not recommended" },
    ],
    chemicalNote:
      "Ratings describe virgin PTFE at ambient temperature and are a general guide. Filler, temperature, concentration and pressure change behaviour — confirm suitability for your media before specifying.",
    temperature: {
      min: "−200 °C",
      max: "+260 °C",
      note: "Typical continuous service range for virgin PTFE. Short-term excursions above +260 °C are possible; mechanical properties decrease as temperature rises.",
    },
    related: ["ptfe-sheets", "ptfe-moulded-rods", "ptfe-tubes", "ptfe-bushes", "carbon-filled-ptfe"],
  },
};

export const products: Product[] = [
  /* 01 — Stock shapes */
  p("ptfe-sheets", "PTFE Sheets", "ptfe-stock-shapes", "Virgin and filled PTFE sheets for gaskets, liners, slide plates and fabricated parts.", ["Gaskets", "Liners", "Slide bearings"], { featured: true, image: featSheetsImg }),
  ptfeRods,
  p("ptfe-tubes", "PTFE Tubes", "ptfe-stock-shapes", "Thick-walled PTFE tubes used as machining stock for bushes, sleeves and rings.", ["Bushes", "Sleeves", "Rings"], { image: img_tubes }),
  p("ptfe-pipes", "PTFE Pipes", "ptfe-stock-shapes", "PTFE pipe for conveying corrosive fluids and for lining duties.", ["Chemical transfer", "Lining"], { image: img_pipes }),
  p("ptfe-films", "PTFE Films", "ptfe-stock-shapes", "Thin skived PTFE film for insulation, release and low-friction layers.", ["Electrical insulation", "Release films"], { image: img_films }),
  p("ptfe-tapes", "PTFE Tapes", "ptfe-stock-shapes", "PTFE tapes for thread sealing, insulation wrapping and anti-stick surfaces.", ["Thread sealing", "Insulation wrap"], { image: img_tapes }),
  p("ptfe-skived-sheets", "PTFE Skived Sheets", "ptfe-stock-shapes", "Sheets skived from moulded billets — uniform thickness and fine surface.", ["Gaskets", "Diaphragms", "Insulation"], { image: img_skived }),
  p("ptfe-moulded-sheets", "PTFE Moulded Sheets", "ptfe-stock-shapes", "Compression-moulded PTFE sheets in heavier thicknesses for machining.", ["Machined plates", "Bearing pads"], { image: img_moulded_sheets }),
  p("ptfe-moulded-rods", "PTFE Moulded Rods", "ptfe-stock-shapes", "Large-diameter compression-moulded PTFE rods with low internal stress.", ["Large seats", "Heavy bushes"], { image: rodsMouldedImg }),
  p("ptfe-granules-powders", "PTFE Granules & Powders", "ptfe-stock-shapes", "PTFE resin granules and powders for moulding and compounding.", ["Moulding", "Compounding"], { image: img_powder }),

  /* 02 — Machined components */
  p("ptfe-bushes", "PTFE Bushes", "machined-components", "Self-lubricating PTFE bushes machined to drawing in virgin or filled grades.", ["Pivot points", "Linkages", "Pumps"], { featured: true, image: featBushesImg }),
  p("ptfe-sleeves", "PTFE Sleeves", "machined-components", "Thin- and thick-walled PTFE sleeves for shafts, liners and insulation.", ["Shaft sleeves", "Liners"], { image: img_sleeves }),
  p("ptfe-bearings", "PTFE Bearings", "machined-components", "Plain and slide bearings exploiting PTFE's low friction under dry running.", ["Slide bearings", "Bridge bearings"], { image: img_bearings }),
  p("ptfe-wear-rings", "PTFE Wear Rings", "machined-components", "Wear rings for pumps and hydraulic cylinders, typically in filled grades.", ["Pumps", "Hydraulics"], { image: img_rings }),
  p("ptfe-guide-rings", "PTFE Guide Rings", "machined-components", "Guide rings and strips that centre pistons and rods while preventing metal contact.", ["Cylinders", "Actuators"], { image: img_guide_rings }),
  p("ptfe-piston-rings", "PTFE Piston Rings", "machined-components", "Piston rings for oil-free compressors in carbon, graphite or bronze-filled PTFE.", ["Compressors"], { image: img_pistonrings }),
  p("ptfe-valve-seats", "PTFE Valve Seats", "machined-components", "Ball and butterfly valve seats machined for tight shut-off in corrosive service.", ["Ball valves", "Butterfly valves"], { image: img_engineering }),
  p("ptfe-seals", "PTFE Seals", "machined-components", "Machined PTFE seals for rotary and reciprocating duty.", ["Rotary shafts", "Reciprocating rods"], { image: img_seals }),
  p("machined-ptfe-gaskets", "Machined PTFE Gaskets", "machined-components", "Gaskets machined from PTFE stock for non-standard profiles and thicknesses.", ["Flanges", "Covers"], { image: img_machined_gaskets }),
  p("ptfe-washers", "PTFE Washers", "machined-components", "Insulating and low-friction PTFE washers in standard and custom sizes.", ["Fasteners", "Insulation"], { image: img_washers }),
  p("ptfe-spacers", "PTFE Spacers", "machined-components", "Dimensionally stable PTFE spacers for electrical and mechanical assemblies.", ["Assemblies", "Insulation"], { image: img_spacers }),
  p("ptfe-rollers", "PTFE Rollers", "machined-components", "Non-stick PTFE rollers and roller covers for handling and processing lines.", ["Conveyors", "Processing lines"], { image: img_rollers }),
  p("custom-cnc-ptfe-components", "Custom CNC PTFE Components", "machined-components", "Turned and milled PTFE parts produced to your drawing and material grade.", ["To drawing"], { image: machinedImg }),
  p("precision-ptfe-parts", "Precision PTFE Parts", "machined-components", "Close-tolerance PTFE parts for instrumentation, laboratory and electronic use.", ["Instrumentation", "Laboratory"], { image: img_precision_parts }),

  /* 03 — Sealing */
  p("ptfe-gaskets", "PTFE Gaskets", "sealing-solutions", "Cut and machined PTFE gaskets for flanged joints in aggressive media.", ["Flanged joints"], { featured: true, image: featGasketsImg }),
  p("ptfe-envelope-gaskets", "PTFE Envelope Gaskets", "sealing-solutions", "PTFE envelope over a compressible insert — chemical resistance with better sealability.", ["Glass-lined equipment", "Fragile flanges"], { image: sealingImg }),
  p("ptfe-ring-gaskets", "PTFE Ring Gaskets", "sealing-solutions", "Flat ring gaskets in PTFE to standard flange sizes or custom dimensions.", ["Pipe flanges"], { image: img_ring_gaskets }),
  p("ptfe-o-rings", "PTFE O-Rings", "sealing-solutions", "Solid PTFE O-rings for static seals where elastomers are not compatible.", ["Static seals"], { image: img_orings }),
  p("ptfe-backup-rings", "PTFE Backup Rings", "sealing-solutions", "Anti-extrusion backup rings supporting O-rings at high pressure.", ["Hydraulics", "High-pressure seals"], { image: img_backup_rings }),
  p("ptfe-gland-packing", "PTFE Gland Packing", "sealing-solutions", "Braided PTFE packing for pump and valve stem sealing.", ["Pumps", "Valve stems"], { image: img_packing }),
  p("ptfe-sealing-rings", "PTFE Sealing Rings", "sealing-solutions", "PTFE sealing rings for rotary and static sealing duties.", ["Rotary seals", "Static seals"], { image: img_sealing_rings }),
  p("ptfe-diaphragms", "PTFE Diaphragms", "sealing-solutions", "Moulded and machined PTFE diaphragms for pumps, valves and instruments.", ["Diaphragm valves", "Metering pumps"], { image: img_water }),
  p("ptfe-bellows", "PTFE Bellows", "sealing-solutions", "Machined PTFE bellows that absorb movement while resisting corrosive media.", ["Mechanical seals", "Couplings"], { image: img_pumps }),
  p("ptfe-expansion-joints", "PTFE Expansion Joints", "sealing-solutions", "PTFE expansion joints absorbing thermal movement and vibration in corrosive lines.", ["Piping", "Vessels"], { image: img_petrochem }),

  /* 04 — Filled PTFE */
  p("glass-filled-ptfe", "Glass-Filled PTFE", "filled-ptfe-compounds", "Glass-fibre reinforced PTFE with improved creep and wear resistance.", ["Seats", "Bearings"], { image: img_glass_filled }),
  p("carbon-filled-ptfe", "Carbon-Filled PTFE", "filled-ptfe-compounds", "Carbon-filled PTFE for high compressive strength and wear resistance.", ["Piston rings", "Seals"], { image: img_carbon_filled }),
  p("graphite-filled-ptfe", "Graphite-Filled PTFE", "filled-ptfe-compounds", "Graphite-filled PTFE for low friction against soft mating surfaces.", ["Dry-running parts"], { image: img_graphite_filled }),
  p("bronze-filled-ptfe", "Bronze-Filled PTFE", "filled-ptfe-compounds", "Bronze-filled PTFE with excellent creep resistance and heat dissipation.", ["Guide rings", "Hydraulics"], { image: img_bronze_filled }),
  p("stainless-steel-filled-ptfe", "Stainless-Steel-Filled PTFE", "filled-ptfe-compounds", "Stainless-steel filled PTFE for high-load, high-temperature service.", ["High-load parts"], { image: img_steel_filled }),
  p("modified-ptfe", "Modified PTFE", "filled-ptfe-compounds", "Second-generation modified PTFE with lower creep and denser structure.", ["Valve seats", "Seals"], { image: img_modified_ptfe }),
  p("special-ptfe-compounds", "Special PTFE Compounds", "filled-ptfe-compounds", "Custom PTFE compounds formulated around a specific application.", ["On application"], { image: img_special_compounds }),

  /* 05 — Advanced fluoropolymers (availability to be confirmed) */
  p("pfa", "PFA", "advanced-fluoropolymers", "Melt-processable perfluoroalkoxy with PTFE-like chemical resistance.", ["High-purity fluid handling"], { image: img_pfa }),
  p("fep", "FEP", "advanced-fluoropolymers", "Fluorinated ethylene propylene — transparent, melt-processable, excellent dielectric.", ["Wire insulation", "Linings"], { image: img_fep }),
  p("etfe", "ETFE", "advanced-fluoropolymers", "Tough, abrasion-resistant fluoropolymer with good mechanical strength.", ["Cable insulation", "Linings"], { image: img_etfe }),
  p("pvdf", "PVDF", "advanced-fluoropolymers", "Stiff, strong fluoropolymer widely used for piping and chemical equipment.", ["Piping", "Tanks"], { image: img_pvdf }),
  p("pctfe", "PCTFE", "advanced-fluoropolymers", "Very low gas permeability and excellent dimensional stability at cryogenic temperatures.", ["Cryogenic seals", "Valve seats"], { image: img_pctfe }),
];

export const productBySlug = (slug: string) => products.find((x) => x.slug === slug);
export const productsInCategory = (slug: CategorySlug) =>
  products.filter((x) => x.category === slug);
const FEATURED_ORDER = ["ptfe-rods", "ptfe-sheets", "ptfe-bushes", "ptfe-gaskets"];
export const featuredProducts = () =>
  FEATURED_ORDER.map((s) => products.find((x) => x.slug === s)!).filter(Boolean);

/** Product's own render, if it has one. Cards without one show a typographic tile. */
export const productImage = (prod: Product): StaticImageData | undefined => prod.image;
/** Image for metadata / JSON-LD: own render, else the category render. */
export const productMetaImage = (prod: Product) => prod.image ?? categoryBySlug(prod.category)!.image;

/** Neutral catalogue facts — the only numbers allowed in animated stats. */
export const catalogueStats = {
  families: categories.length,
  productLines: products.length,
};
