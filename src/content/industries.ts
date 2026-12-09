import type { StaticImageData } from "next/image";
import i0 from "@/assets/renders/ind-chemical.webp";
import i1 from "@/assets/renders/ind-pharma.webp";
import i2 from "@/assets/renders/ind-oilgas.webp";
import i3 from "@/assets/renders/ind-petrochem.webp";
import i4 from "@/assets/renders/ind-food.webp";
import i5 from "@/assets/renders/ind-semicon.webp";
import i6 from "@/assets/renders/ind-electrical.webp";
import i7 from "@/assets/renders/ind-automotive.webp";
import i8 from "@/assets/renders/ind-aerospace.webp";
import i9 from "@/assets/renders/ind-water.webp";
import i10 from "@/assets/renders/ind-paper.webp";
import i11 from "@/assets/renders/ind-textile.webp";
import i12 from "@/assets/renders/ind-mining.webp";
import i13 from "@/assets/renders/ind-marine.webp";
import i14 from "@/assets/renders/ind-pumps.webp";
import i15 from "@/assets/renders/ind-hydraulics.webp";
import i16 from "@/assets/renders/ind-lab.webp";

/**
 * Industries served (17). The brief fixes the count at 17 but the summary did not
 * list them — TODO: Dev to confirm / replace this list.
 */
export const industries: { name: string; note: string; image: StaticImageData }[] = [
  { name: "Chemical Processing", note: "Seats, linings, gaskets for corrosive media", image: i0 },
  { name: "Pharmaceutical", note: "Inert components for process & lab equipment", image: i1 },
  { name: "Oil & Gas", note: "Seals, backup rings, valve seats", image: i2 },
  { name: "Petrochemical & Refining", note: "Gaskets, packings, expansion joints", image: i3 },
  { name: "Food & Beverage", note: "Non-stick machine parts (grade-dependent)", image: i4 },
  { name: "Semiconductor & Electronics", note: "Insulators, high-purity parts", image: i5 },
  { name: "Electrical & Power", note: "Insulation, spacers, films", image: i6 },
  { name: "Automotive", note: "Bushes, seals, washers", image: i7 },
  { name: "Aerospace & Defence", note: "Precision machined parts", image: i8 },
  { name: "Water & Wastewater", note: "Diaphragms, seals, linings", image: i9 },
  { name: "Pulp & Paper", note: "Rollers, wear parts, packings", image: i10 },
  { name: "Textile", note: "Low-friction guides and rollers", image: i11 },
  { name: "Mining & Minerals", note: "Wear and sealing components", image: i12 },
  { name: "Marine & Offshore", note: "Corrosion-resistant bearings", image: i13 },
  { name: "Pumps & Valves (OEM)", note: "Seats, seals, wear rings", image: i14 },
  { name: "Hydraulics & Pneumatics", note: "Guide rings, piston rings", image: i15 },
  { name: "Laboratory & Analytical", note: "Inert precision parts", image: i16 },
];
