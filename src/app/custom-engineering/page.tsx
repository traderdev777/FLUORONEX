import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import engineeringImg from "@/assets/renders/engineering.webp";
import precisionImg from "@/assets/renders/p-precision-parts.webp";
import { company } from "@/content/company";
import { Reveal } from "@/components/Reveal";
import { Breadcrumb } from "@/components/Breadcrumb";
import { RfqForm } from "@/components/RfqForm";
import { ArrowRight, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Custom PTFE Parts to Drawing — Custom Engineering",
  description:
    "Send a drawing for PTFE and filled-PTFE parts machined to your specification. Grade recommendation, feasibility and tolerance review, quotation in INR or USD. Upload PDF, DWG, DXF, STEP, IGES, JPG or PNG.",
  alternates: { canonical: "/custom-engineering" },
  openGraph: { title: "Custom PTFE parts to drawing | FLUORONEX", url: "/custom-engineering" },
};

const PROCESS = [
  {
    t: "Share your drawing",
    d: "Upload a 2D drawing or 3D model with quantity and operating conditions. A worn sample's measured dimensions are a workable starting point too.",
    out: "Enquiry reference FNX-YYYYMMDD-XXXX",
  },
  {
    t: "Material & grade recommendation",
    d: "We match the grade to the duty: virgin PTFE where chemistry and purity dominate, filled or modified grades where wear, creep or load do.",
    out: "Recommended grade, with the reasoning",
  },
  {
    t: "Feasibility & tolerance review",
    d: "We check features, wall sections and tolerances against how PTFE actually behaves when machined and in service, and flag anything that needs a conversation.",
    out: "Comments on tolerances, features and stock size",
  },
  {
    t: "Quotation",
    d: "A written quotation in INR or USD that names the grade, the drawing revision quoted against, quantity and lead time.",
    out: "Quotation in INR or USD",
  },
  {
    t: "Production & inspection",
    d: "Parts are machined from suitable stock and checked against the critical dimensions on your drawing before release.",
    out: "Parts checked to drawing",
  },
  {
    t: "Dispatch",
    d: "Packed to protect machined surfaces and shipped within India or internationally, with the documentation agreed at quotation.",
    out: "Shipment & agreed documents",
  },
];

const SEND: { item: string; why: string; eg: string; key?: boolean }[] = [
  { item: "Drawing or 3D model", why: "Defines geometry, tolerances and surface finish — the basis of the quotation.", eg: "PDF with tolerances, or STEP", key: true },
  { item: "Quantity", why: "Sets stock form (rod, tube, moulded billet) and the machining approach.", eg: "250 pcs, then 1,000 / year", key: true },
  { item: "Material grade", why: "If specified, we quote it; if not, we recommend one. Say “not sure” rather than guess.", eg: "25% glass-filled PTFE", key: true },
  { item: "Operating temperature", why: "PTFE's dimensions and strength move with temperature; the range drives grade and clearance.", eg: "−20 to +180 °C", key: true },
  { item: "Pressure / load", why: "Decides whether virgin PTFE will cold-flow and whether a filled grade is needed.", eg: "16 bar · 5 MPa contact", key: true },
  { item: "Media", why: "Some fillers are attacked by media that PTFE itself shrugs off.", eg: "40% NaOH, 80 °C", key: true },
  { item: "Motion & mating surface", why: "For bearings, rings and seals — speed and counter-face set the wear grade.", eg: "Reciprocating on hard-chromed rod" },
  { item: "Required date", why: "Lets us quote a realistic lead time against stock availability.", eg: "Dispatch by 15 March" },
];

const NOTES = [
  {
    t: "Thermal expansion",
    d: "PTFE expands roughly ten times as much as steel per degree. Fits and clearances should be designed for the operating temperature, not the inspection room.",
  },
  {
    t: "The 19 °C transition",
    d: "PTFE undergoes a crystalline transition near 19 °C with a step change in volume. Critical dimensions are best specified and measured at a stated temperature, typically 23 °C.",
  },
  {
    t: "Creep and cold flow",
    d: "Under sustained load virgin PTFE deforms slowly. Confine it in a groove, reduce contact stress, or move to a glass, carbon or bronze-filled grade.",
  },
  {
    t: "Tolerances that hold",
    d: "Very tight tolerances on thin or long PTFE sections may not survive temperature change or unclamping. We will tell you where a tolerance can be opened without affecting function.",
  },
];

const FORMATS = ["PDF", "DWG", "DXF", "STEP / STP", "IGES", "JPG", "PNG"];

export default function CustomEngineeringPage() {
  const wa = `${company.whatsapp.url}?text=${encodeURIComponent("Hello FLUORONEX, I would like to send a drawing for a custom PTFE part.")}`;
  return (
    <>
      {/* ---------------------------------------------------------- Head */}
      <section className="container-x pt-[132px] pb-20 sm:pb-28">
        <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Custom Engineering", path: "/custom-engineering" }]} />
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-12">
          <div className="col-span-12 flex flex-col lg:col-span-5">
            <p className="label hero-in text-signal">Custom engineering</p>
            <h1 className="hero-in display mt-5 text-[44px] leading-[0.98] text-navy-900 sm:text-[64px] lg:text-[72px]" style={{ animationDelay: "60ms" }}>
              Parts made to your drawing.
            </h1>
            <p className="hero-in mt-7 max-w-md text-[17px] leading-[1.65] text-steel-600" style={{ animationDelay: "120ms" }}>
              Most PTFE components are not catalogue items. Send the drawing and the duty; we recommend the grade,
              review the tolerances, and quote the part.
            </p>
            <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
              <a href="#drawing-enquiry" className="btn btn-primary group">
                Upload a drawing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <WhatsApp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <dl className="mt-auto hidden grid-cols-3 border-t border-navy-900 pt-6 lg:grid">
              {[
                ["Formats", "7 accepted"],
                ["Per file", "20 MB max"],
                ["Files", "Up to 5"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-steel-500">{k}</dt>
                  <dd className="mt-2 text-[16px] font-semibold text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-steel-100 lg:aspect-[5/4]">
              <Image src={engineeringImg} alt="Machined PTFE valve seat on an engineering drawing beside a caliper" fill priority sizes="(min-width:1024px) 55vw, 100vw" placeholder="blur" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Process */}
      <section className="border-t border-steel-200 bg-steel-50 py-24 sm:py-32">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="label text-signal">Process</p>
                <h2 className="display mt-5 text-[34px] leading-[1.04] text-navy-900 sm:text-[48px]">Six steps from drawing to dispatch.</h2>
                <p className="mt-6 max-w-sm text-[15px] leading-[1.7] text-steel-600">
                  Each step produces something you can see. Nothing goes to production until the grade and the
                  tolerances have been agreed.
                </p>
              </Reveal>
            </div>
          </div>
          <ol className="col-span-12 border-t border-navy-900 lg:col-span-7 lg:col-start-6">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 40} className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-steel-300 py-8 sm:grid-cols-[72px_1fr_200px] sm:gap-x-6">
                <span className="display text-[30px] leading-none text-steel-300 tabular-nums sm:text-[40px]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[19px] font-semibold tracking-[-0.01em] text-navy-900">{s.t}</p>
                  <p className="mt-2 text-[15px] leading-[1.7] text-steel-600">{s.d}</p>
                </div>
                <p className="col-start-2 mt-4 border-l-2 border-signal pl-3 text-[13px] leading-snug text-navy-900 sm:col-start-3 sm:mt-1">
                  <span className="label block text-steel-500">Output</span>
                  <span className="mt-1 block">{s.out}</span>
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- What to send */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <Reveal className="col-span-12 lg:col-span-6">
            <p className="label text-signal">What to send</p>
            <h2 className="display mt-5 text-[34px] leading-[1.04] text-navy-900 sm:text-[48px]">A complete enquiry quotes faster.</h2>
          </Reveal>
          <Reveal className="col-span-12 flex items-end lg:col-span-4 lg:col-start-9" delay={80}>
            <p className="text-[15px] leading-[1.7] text-steel-600">
              <span className="mr-2 inline-block h-[7px] w-[7px] bg-signal align-middle" />
              marks what we need for every part. The rest sharpens the recommendation.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14" delay={60}>
          {/* Desktop table */}
          <table className="spec-table hidden md:table">
            <caption className="sr-only">Information to include with a drawing enquiry</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[26%]">Information</th>
                <th scope="col">Why it matters</th>
                <th scope="col" className="w-[26%]">Example</th>
              </tr>
            </thead>
            <tbody>
              {SEND.map((r) => (
                <tr key={r.item}>
                  <td className="font-semibold text-navy-900">
                    <span className={`mr-3 inline-block h-[7px] w-[7px] align-middle ${r.key ? "bg-signal" : "border border-steel-400"}`} />
                    {r.item}
                  </td>
                  <td className="text-steel-600">{r.why}</td>
                  <td className="font-mono text-[12px] text-navy-900">{r.eg}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Mobile list */}
          <ul className="border-t border-navy-900 md:hidden">
            {SEND.map((r) => (
              <li key={r.item} className="border-b border-steel-200 py-5">
                <p className="text-[16px] font-semibold text-navy-900">
                  <span className={`mr-3 inline-block h-[7px] w-[7px] align-middle ${r.key ? "bg-signal" : "border border-steel-400"}`} />
                  {r.item}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{r.why}</p>
                <p className="mt-2 font-mono text-[12px] text-steel-500">e.g. {r.eg}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------- Designing for PTFE */}
      <section className="border-t border-steel-200 py-24 sm:py-32">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 md:col-span-5 lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-steel-100">
              <Image src={precisionImg} alt="Small precision-machined PTFE parts" fill sizes="(min-width:768px) 35vw, 100vw" placeholder="blur" className="object-cover" />
            </div>
          </Reveal>
          <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="label text-signal">Designing for PTFE</p>
              <h2 className="display mt-5 text-[30px] leading-[1.08] text-navy-900 sm:text-[40px]">Four things worth knowing before you dimension the part.</h2>
            </Reveal>
            <dl className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {NOTES.map((n, i) => (
                <Reveal key={n.t} delay={i * 60} className="border-t border-navy-900 py-6">
                  <dt className="text-[17px] font-semibold text-navy-900">{n.t}</dt>
                  <dd className="mt-2 text-[14px] leading-[1.7] text-steel-600">{n.d}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={200}>
              <Link href="/technical-library" className="group mt-8 inline-flex items-center gap-2 border-b border-navy-900 pb-1 text-[14px] font-medium text-navy-900">
                Grade data in the technical library
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Form */}
      <section id="drawing-enquiry" className="scroll-mt-20 bg-navy-950 py-24 text-white sm:py-32">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-white/50">Drawing enquiry</p>
            <h2 className="display mt-5 text-[34px] leading-[1.04] sm:text-[48px]">Send the drawing.</h2>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.7] text-white/60">
              You receive an enquiry reference as soon as the form is submitted. Quote it in any follow-up by email or
              WhatsApp.
            </p>
            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="label text-white/45">Accepted formats</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {FORMATS.map((f) => (
                  <li key={f} className="border border-white/25 px-2.5 py-1 font-mono text-[11px] tracking-wider text-white/85">{f}</li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-white/50">Up to 5 files · 20 MB per file</p>
            </div>
            <div className="mt-10 border-t border-white/15 pt-6 text-[14px] text-white/60">
              Prefer email?{" "}
              <a href={`mailto:${company.email}`} className="link-underline text-white">{company.email}</a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <RfqForm variant="drawing" tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
