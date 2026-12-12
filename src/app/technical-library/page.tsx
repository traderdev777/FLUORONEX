import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Technical Library — PTFE Properties, Material Comparison & Filler Guide",
  description:
    "Typical properties of virgin PTFE, a comparison of PTFE with PEEK, Nylon (PA6), UHMWPE, POM and PVDF, a filled-PTFE selection guide, and how to choose a PTFE grade. Typical values — verify against the grade datasheet.",
  alternates: { canonical: "/technical-library" },
  openGraph: { title: "Technical Library | FLUORONEX", url: "/technical-library" },
};

const TYPICAL = "Typical values — verify against the grade datasheet";

/* ------------------------------------------------------------------ */
/* (a) Typical properties — virgin PTFE                                */
/* ------------------------------------------------------------------ */
const PROPS: { group: string; rows: { p: string; std: string; unit: string; v: string; note?: string }[] }[] = [
  {
    group: "Physical",
    rows: [
      { p: "Density", std: "ASTM D792", unit: "g/cm³", v: "2.14 – 2.20" },
      { p: "Water absorption (24 h)", std: "ASTM D570", unit: "%", v: "< 0.01" },
    ],
  },
  {
    group: "Mechanical",
    rows: [
      { p: "Tensile strength", std: "ASTM D4894", unit: "MPa", v: "20 – 35" },
      { p: "Elongation at break", std: "ASTM D4894", unit: "%", v: "250 – 400" },
      { p: "Hardness", std: "ASTM D2240", unit: "Shore D", v: "50 – 60" },
      { p: "Coefficient of friction (dynamic)", std: "—", unit: "—", v: "0.05 – 0.10", note: "Dry, against polished steel" },
    ],
  },
  {
    group: "Thermal",
    rows: [
      { p: "Continuous service temperature", std: "—", unit: "°C", v: "−200 to +260" },
      { p: "Melting point", std: "ASTM D4591", unit: "°C", v: "≈ 327" },
      { p: "Thermal conductivity", std: "ASTM C177", unit: "W/m·K", v: "≈ 0.25" },
    ],
  },
  {
    group: "Electrical",
    rows: [
      { p: "Dielectric strength", std: "ASTM D149", unit: "kV/mm", v: "15 – 25", note: "≈ 2 mm specimen; much higher for thin film" },
      { p: "Dielectric constant (1 MHz)", std: "ASTM D150", unit: "—", v: "≈ 2.1" },
      { p: "Volume resistivity", std: "ASTM D257", unit: "Ω·cm", v: "> 10¹⁸" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* (b) Comparison                                                      */
/* ------------------------------------------------------------------ */
type Mat = {
  m: string;
  full: string;
  temp: string;
  chem: number;
  friction: string;
  wear: number;
  creep: number;
  cost: string;
  watch: string;
  self?: boolean;
};
const MATS: Mat[] = [
  { m: "PTFE", full: "Polytetrafluoroethylene", temp: "260", chem: 5, friction: "Very low", wear: 1, creep: 1, cost: "Medium", watch: "Virgin grade creeps and wears under load — fillers address both.", self: true },
  { m: "PEEK", full: "Polyether ether ketone", temp: "≈ 250", chem: 4, friction: "Moderate", wear: 5, creep: 5, cost: "Very high", watch: "Attacked by concentrated sulphuric and nitric acid." },
  { m: "PA6", full: "Nylon 6", temp: "80 – 100", chem: 2, friction: "Moderate", wear: 4, creep: 3, cost: "Low", watch: "Absorbs water and swells; attacked by mineral acids." },
  { m: "UHMWPE", full: "Ultra-high-molecular-weight PE", temp: "≈ 80", chem: 4, friction: "Low", wear: 5, creep: 1, cost: "Low", watch: "Low temperature ceiling; strong oxidisers and some hydrocarbons." },
  { m: "POM", full: "Acetal (polyoxymethylene)", temp: "90 – 100", chem: 2, friction: "Low", wear: 4, creep: 4, cost: "Low", watch: "Poor resistance to strong acids and oxidisers." },
  { m: "PVDF", full: "Polyvinylidene fluoride", temp: "≈ 150", chem: 4, friction: "Moderate", wear: 3, creep: 3, cost: "Medium–high", watch: "Attacked by strong bases, ketones and amines." },
];

function Meter({ v, label }: { v: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-[3px]" role="img" aria-label={`${label}: ${v} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-[11px] w-[6px] ${i <= v ? "bg-navy-900" : "bg-steel-200"}`} />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* (c) Filler guide                                                    */
/* ------------------------------------------------------------------ */
const FILLERS: { name: string; load: string; improves: string; watch: string; uses: string; href: string; link: string }[] = [
  {
    name: "Virgin PTFE",
    load: "100% PTFE resin",
    improves: "The reference grade: widest chemical resistance, best dielectric properties, lowest friction, white and unfilled.",
    watch: "Cold flow under sustained load; relatively high wear in dynamic duty.",
    uses: "Chemical-service gaskets and seals, electrical insulators, laboratory and high-purity parts.",
    href: "/products?category=ptfe-stock-shapes",
    link: "PTFE stock shapes",
  },
  {
    name: "Glass-filled PTFE",
    load: "Typically 15 – 25% glass fibre",
    improves: "Creep and deformation under load, wear resistance and dimensional stability, while keeping good electrical insulation.",
    watch: "Attacked by hydrofluoric acid and hot strong alkalis; abrasive against soft mating surfaces.",
    uses: "Valve seats, gaskets under load, guide rings, bearing pads.",
    href: "/products/glass-filled-ptfe",
    link: "Glass-filled PTFE",
  },
  {
    name: "Carbon-filled PTFE",
    load: "Typically 25% carbon",
    improves: "Compressive strength, hardness and wear resistance; better thermal conductivity; works well in water.",
    watch: "Electrically conductive — not for insulating parts.",
    uses: "Piston rings for non-lubricated compressors, bearings, dynamic seals.",
    href: "/products/carbon-filled-ptfe",
    link: "Carbon-filled PTFE",
  },
  {
    name: "Graphite-filled PTFE",
    load: "Typically 5 – 15% graphite",
    improves: "Lower friction and gentler wear on soft counter-faces; good dry-running behaviour.",
    watch: "Lower load capacity than carbon or bronze grades; often blended with carbon.",
    uses: "Bearings and seals running against aluminium, brass or unhardened steel.",
    href: "/products/graphite-filled-ptfe",
    link: "Graphite-filled PTFE",
  },
  {
    name: "Bronze-filled PTFE",
    load: "Typically 40 – 60% bronze",
    improves: "The highest creep resistance and heat dissipation of the common grades; good wear under high load.",
    watch: "Poor resistance to acids and many corrosive media; conductive; heavy.",
    uses: "Hydraulic guide rings and piston seals, high-load bearing strips.",
    href: "/products/bronze-filled-ptfe",
    link: "Bronze-filled PTFE",
  },
  {
    name: "Stainless-steel-filled PTFE",
    load: "Typically 50 – 60% stainless steel",
    improves: "High load and temperature capacity with better corrosion resistance than bronze-filled grades.",
    watch: "Abrasive on soft counter-faces; conductive.",
    uses: "High-load seats and seals, hydraulic components in water or steam service.",
    href: "/products/stainless-steel-filled-ptfe",
    link: "Stainless-steel-filled PTFE",
  },
  {
    name: "Modified PTFE",
    load: "Chemically modified PTFE, unfilled",
    improves: "Markedly lower creep and permeability, denser structure and smoother surface — with the chemical resistance of virgin PTFE.",
    watch: "Higher cost than virgin PTFE; availability by size and form varies.",
    uses: "Valve seats and seals, linings and high-purity fluid handling.",
    href: "/products/modified-ptfe",
    link: "Modified PTFE",
  },
];

/* ------------------------------------------------------------------ */
/* (d) How to choose                                                   */
/* ------------------------------------------------------------------ */
const CHOOSE = [
  {
    q: "Start with the medium.",
    a: "If the part sees aggressive chemistry and little load, virgin or modified PTFE is the default. Hydrofluoric acid or hot strong alkali rules out glass; acids rule out bronze.",
  },
  {
    q: "Then the load.",
    a: "Sustained compressive or sealing stress calls for a filled or modified grade. For the highest loads, look at bronze, stainless-steel or carbon-filled PTFE — chemistry permitting.",
  },
  {
    q: "Then motion and the counter-face.",
    a: "Dynamic duty against hardened steel suits carbon or carbon-graphite grades. Against aluminium, brass or soft steel, use graphite-filled PTFE and avoid glass.",
  },
  {
    q: "Check the electrical requirement.",
    a: "Insulators should be virgin or glass-filled. Where static must be dissipated, carbon-filled PTFE is conductive by design.",
  },
  {
    q: "Confirm the temperature window.",
    a: "PTFE grades share a typical continuous range of −200 to +260 °C, but fillers keep parts dimensionally steadier at the top of it. Design fits for operating temperature.",
  },
  {
    q: "Be ready for a different answer.",
    a: "If the duty needs structural stiffness at temperature, PTFE may be the wrong material. We would rather say so at enquiry than after installation.",
  },
];

const NAV = [
  ["properties", "PTFE properties"],
  ["comparison", "Material comparison"],
  ["fillers", "Filler guide"],
  ["choosing", "Choosing a grade"],
];

function Head({ id, index, title, children }: { id: string; index: string; title: string; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-5">
      <Reveal className="col-span-12 lg:col-span-7">
        <p className="label text-signal">
          <a href={`#${id}`} className="hover:underline">{index}</a>
        </p>
        <h2 className="display mt-4 text-[32px] leading-[1.05] text-navy-900 sm:text-[44px]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal className="col-span-12 flex flex-col justify-end text-[15px] leading-[1.7] text-steel-600 lg:col-span-4 lg:col-start-9" delay={80}>
          {children}
        </Reveal>
      )}
    </div>
  );
}

function TypicalBadge() {
  return (
    <p className="label inline-flex items-center gap-2 border border-signal/40 px-3 py-2 text-signal">
      <span className="h-[6px] w-[6px] bg-signal" />
      {TYPICAL}
    </p>
  );
}

export default function TechnicalLibraryPage() {
  return (
    <>
      {/* ---------------------------------------------------------- Head */}
      <section className="container-x pt-[132px] pb-14">
        <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Technical Library", path: "/technical-library" }]} />
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8">
          <h1 className="hero-in display col-span-12 text-[44px] leading-[1] text-navy-900 sm:text-[64px] lg:col-span-8 lg:text-[80px]">
            Technical library.
          </h1>
          <div className="hero-in col-span-12 flex flex-col justify-end gap-6 lg:col-span-4" style={{ animationDelay: "120ms" }}>
            <p className="text-[16px] leading-[1.65] text-steel-600">
              Reference data for specifying PTFE: what the material does, how it compares, and which filler to choose.
            </p>
          </div>
        </div>
        <div className="hero-in mt-10" style={{ animationDelay: "180ms" }}>
          <TypicalBadge />
          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-steel-500">
            Figures are typical published values for guidance in material selection. They vary with grade, processing,
            form and test conditions, and are not specification limits.
          </p>
        </div>
      </section>

      {/* Sticky sub-nav */}
      <div className="sticky top-16 z-30 border-y border-steel-200 bg-white/95 backdrop-blur">
        <nav aria-label="On this page" className="container-x flex gap-8 overflow-x-auto [scrollbar-width:none]">
          {NAV.map(([id, l], i) => (
            <a key={id} href={`#${id}`} className="flex shrink-0 items-baseline gap-2 py-4 text-[13px] font-medium text-steel-600 hover:text-navy-900">
              <span className="font-mono text-[11px] text-steel-400">{String.fromCharCode(97 + i)}</span>
              {l}
            </a>
          ))}
        </nav>
      </div>

      {/* ---------------------------------------------------------- (a) Properties */}
      <section id="properties" className="container-x scroll-mt-32 py-20 sm:py-28">
        <Head id="properties" index="(a) Typical properties" title="Virgin PTFE, by the numbers.">
          <p>Unfilled PTFE measured on standard test specimens. Filled grades differ — see the filler guide below.</p>
        </Head>
        <Reveal className="mt-12 overflow-x-auto" delay={60}>
          <table className="spec-table min-w-[640px]">
            <caption className="sr-only">Typical properties of virgin PTFE — {TYPICAL}</caption>
            <thead>
              <tr>
                <th scope="col">Property</th>
                <th scope="col">Standard</th>
                <th scope="col">Unit</th>
                <th scope="col" className="text-right">Typical value</th>
              </tr>
            </thead>
            {PROPS.map((g) => (
              <tbody key={g.group}>
                <tr className="hover:bg-transparent">
                  <th scope="rowgroup" colSpan={4} className="!border-b-steel-200 !pt-8 !text-navy-900">
                    {g.group}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.p}>
                    <td className="font-medium text-navy-900">
                      {r.p}
                      {r.note && <span className="mt-1 block text-[12px] font-normal text-steel-500">{r.note}</span>}
                    </td>
                    <td className="whitespace-nowrap font-mono text-[12px] text-steel-500">{r.std}</td>
                    <td className="whitespace-nowrap text-steel-600">{r.unit}</td>
                    <td className="whitespace-nowrap text-right font-mono text-[13px] text-navy-900 tabular-nums">{r.v}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </Reveal>
        <p className="mt-5 text-[12px] text-steel-500">{TYPICAL}.</p>
      </section>

      {/* ---------------------------------------------------------- (b) Comparison */}
      <section id="comparison" className="scroll-mt-32 bg-steel-50 py-20 sm:py-28">
        <div className="container-x">
          <Head id="comparison" index="(b) Material comparison" title="PTFE against the usual alternatives.">
            <p>
              Ratings are relative within this group of six unfilled engineering plastics (5 = best). Temperatures are
              typical maximum continuous service values.
            </p>
          </Head>

          <p className="label mt-10 text-steel-500 md:hidden" aria-hidden>Swipe to compare →</p>
          <Reveal className="mt-4 -mx-5 overflow-x-auto md:mt-12 px-5 sm:mx-0 sm:px-0" delay={60}>
            <table className="spec-table min-w-[920px] bg-white">
              <caption className="sr-only">Comparison of PTFE, PEEK, PA6, UHMWPE, POM and PVDF — {TYPICAL}</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 z-10 bg-white !pl-5">Material</th>
                  <th scope="col" className="text-right">Max. continuous °C</th>
                  <th scope="col">Chemical resistance</th>
                  <th scope="col">Friction</th>
                  <th scope="col">Wear</th>
                  <th scope="col">Creep resistance</th>
                  <th scope="col">Relative cost</th>
                </tr>
              </thead>
              <tbody>
                {MATS.map((x) => (
                  <tr key={x.m}>
                    <th scope="row" className={`sticky left-0 z-10 !border-b !border-steel-200 bg-white !py-4 !pl-5 text-left align-top !font-sans !text-[14px] !normal-case !tracking-normal ${x.self ? "shadow-[inset_3px_0_0_var(--color-signal)]" : ""}`}>
                      <span className="block text-[16px] font-semibold text-navy-900">{x.m}</span>
                      <span className="block text-[12px] font-normal text-steel-500">{x.full}</span>
                    </th>
                    <td className="text-right font-mono text-[14px] text-navy-900 tabular-nums">{x.temp}</td>
                    <td><Meter v={x.chem} label="Chemical resistance" /></td>
                    <td className="text-navy-900">{x.friction}</td>
                    <td>
                      <Meter v={x.wear} label="Wear resistance" />
                      {x.self && <span className="mt-1 block text-[11px] text-steel-500">Filled grades: 4</span>}
                    </td>
                    <td>
                      <Meter v={x.creep} label="Creep resistance" />
                      {x.self && <span className="mt-1 block text-[11px] text-steel-500">Filled grades: 3</span>}
                    </td>
                    <td className="text-navy-900">{x.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-10 border-t border-navy-900 sm:grid-cols-2 lg:grid-cols-3">
            {MATS.map((x, i) => (
              <Reveal key={x.m} delay={i * 40} className="border-b border-steel-300 py-5">
                <p className="label text-steel-500">
                  <span className="text-navy-900">{x.m}</span> · watch for
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{x.watch}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-steel-500">
            {TYPICAL}. Relative cost is indicative for stock shapes and varies with form, size and market.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------- (c) Fillers */}
      <section id="fillers" className="container-x scroll-mt-32 py-20 sm:py-28">
        <Head id="fillers" index="(c) Filler selection guide" title="What each filler changes.">
          <p>Fillers trade some of PTFE&apos;s chemical inertness for mechanical performance. Choose the one whose trade-off your duty can afford.</p>
        </Head>

        <div className="mt-12 border-t border-navy-900">
          <div className="hidden grid-cols-12 gap-x-6 border-b border-steel-200 py-3 lg:grid">
            {[
              ["Grade", "col-span-3"],
              ["Improves", "col-span-3"],
              ["Watch for", "col-span-3"],
              ["Typical uses", "col-span-3"],
            ].map(([h, c]) => (
              <span key={h} className={`label text-steel-500 ${c}`}>{h}</span>
            ))}
          </div>
          {FILLERS.map((f, i) => (
            <Reveal key={f.name} delay={i * 30} className="grid grid-cols-12 gap-x-6 gap-y-4 border-b border-steel-200 py-8">
              <div className="col-span-12 lg:col-span-3">
                <p className="text-[20px] font-semibold tracking-[-0.01em] text-navy-900">{f.name}</p>
                <p className="mt-1 font-mono text-[12px] text-steel-500">{f.load}</p>
                <Link href={f.href} className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-navy-900">
                  {f.link}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="col-span-12 sm:col-span-4 lg:col-span-3">
                <p className="label text-steel-400 lg:hidden">Improves</p>
                <p className="mt-1 text-[14px] leading-[1.7] text-navy-900 lg:mt-0">{f.improves}</p>
              </div>
              <div className="col-span-12 sm:col-span-4 lg:col-span-3">
                <p className="label text-steel-400 lg:hidden">Watch for</p>
                <p className="mt-1 text-[14px] leading-[1.7] text-steel-600 lg:mt-0">{f.watch}</p>
              </div>
              <div className="col-span-12 sm:col-span-4 lg:col-span-3">
                <p className="label text-steel-400 lg:hidden">Typical uses</p>
                <p className="mt-1 text-[14px] leading-[1.7] text-steel-600 lg:mt-0">{f.uses}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-steel-500">{TYPICAL}. Filler percentages are common industry compositions; confirm the exact grade for your order.</p>
      </section>

      {/* ---------------------------------------------------------- (d) Choosing */}
      <section id="choosing" className="scroll-mt-32 bg-navy-950 py-20 text-white sm:py-28">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <p className="label text-white/50">(d) How to choose a grade</p>
              <h2 className="display mt-4 text-[32px] leading-[1.05] sm:text-[44px]">Six questions, in this order.</h2>
              <p className="mt-6 max-w-sm text-[15px] leading-[1.7] text-white/60">
                The order matters: chemistry eliminates grades outright, while load and motion decide between the
                ones that remain.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/custom-engineering#drawing-enquiry" className="btn btn-primary group">
                  Ask for a grade recommendation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
          <ol className="col-span-12 border-t border-white/20 lg:col-span-7 lg:col-start-6">
            {CHOOSE.map((c, i) => (
              <Reveal as="li" key={c.q} delay={i * 50} className="grid grid-cols-[48px_1fr] border-b border-white/10 py-7 sm:grid-cols-[64px_1fr]">
                <span className="label pt-[6px] text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[20px] font-semibold tracking-[-0.01em]">{c.q}</p>
                  <p className="mt-2 max-w-xl text-[15px] leading-[1.7] text-white/65">{c.a}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
