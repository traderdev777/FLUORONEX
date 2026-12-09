import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/renders/hero-machined-ptfe.webp";
import macroImg from "@/assets/renders/ptfe-macro.webp";
import engineeringImg from "@/assets/renders/engineering.webp";
import qualityImg from "@/assets/renders/quality.webp";
import globalImg from "@/assets/renders/global.webp";
import { categories, productsInCategory, featuredProducts, catalogueStats } from "@/content/products";
import { industries } from "@/content/industries";
import { company } from "@/content/company";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { SectionHead, SectionIndex } from "@/components/SectionHead";
import { ProductCard } from "@/components/ProductCard";
import { RfqForm } from "@/components/RfqForm";
import { ArrowRight, Phone, WhatsApp } from "@/components/Icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Categories />
      <WhyChoose />
      <Industries />
      <Engineering />
      <Materials />
      <Quality />
      <Global />
      <Featured />
      <Rfq />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  const stats = [
    { n: catalogueStats.families, label: "Product families" },
    { n: industries.length, label: "Industries served" },
    { n: catalogueStats.productLines, label: "Product lines" },
  ];
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0">
        <Image
          src={heroImg}
          alt="Precision-machined white PTFE component on a dark surface"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[70%_50%] opacity-90"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050f1f_0%,rgba(5,15,31,0.92)_30%,rgba(5,15,31,0.35)_62%,rgba(5,15,31,0.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(0deg,#050f1f,transparent)]" />
      </div>

      <div className="container-x relative flex min-h-[max(640px,100svh)] flex-col pt-[140px] pb-10 lg:min-h-[max(760px,100svh)]">
        <div className="flex flex-1 flex-col justify-center">
          <div className="hero-in" style={{ animationDelay: "80ms" }}>
            <p className="label flex items-center gap-3 text-white/60">
              <span className="h-[7px] w-[7px] bg-signal" />
              Industrial PTFE &amp; Fluoropolymer Solutions
            </p>
          </div>
          <div className="hero-in" style={{ animationDelay: "160ms" }}>
            <h1 className="display mt-8 max-w-[14ch] text-[42px] leading-[0.98] sm:text-[64px] lg:max-w-none lg:text-[88px] xl:text-[100px]">
              Engineering performance.
              <span className="block text-steel-400">Powered by fluoropolymers.</span>
            </h1>
          </div>
          <div className="hero-in" style={{ animationDelay: "260ms" }}>
            <p className="mt-8 max-w-[540px] text-[17px] leading-[1.6] text-white/70 sm:text-[19px]">
              Advanced Industrial PTFE Products and Precision Fluoropolymer Solutions for Demanding Industrial
              Applications.
            </p>
          </div>
          <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
            <Link href="/products" className="btn btn-light group bg-white !text-navy-900 hover:bg-steel-100">
              Explore Our Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/#rfq" className="btn btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="hero-in mt-16 grid grid-cols-3 border-t border-white/15 pt-6" style={{ animationDelay: "480ms" }}>
          {stats.map((s, i) => (
            <div key={s.label} className={`pr-4 ${i > 0 ? "border-l border-white/15 pl-4 sm:pl-8" : ""}`}>
              <p className="display text-[30px] leading-none sm:text-[44px]">
                <Counter value={s.n} />
              </p>
              <p className="label mt-3 text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Intro() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
        <Reveal className="col-span-12">
          <SectionIndex index={1} label="Introduction" />
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-9" delay={60}>
          <p className="display text-[28px] leading-[1.18] text-navy-900 sm:text-[38px] lg:text-[48px] lg:leading-[1.12]">
            FLUORONEX supplies PTFE stock shapes, precision-machined components, sealing solutions and engineered
            fluoropolymer compounds{" "}
            <span className="text-steel-400">
              to manufacturers and plant operators for whom material failure is not an option.
            </span>
          </p>
        </Reveal>

        <Reveal className="col-span-12 md:col-span-6 lg:col-span-5" delay={80}>
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
            <Image src={macroImg} alt="Macro view of a skived PTFE edge" fill sizes="(min-width:1024px) 40vw, (min-width:768px) 50vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
        </Reveal>
        <div className="col-span-12 flex flex-col justify-end gap-6 md:col-span-6 lg:col-span-5 lg:col-start-8">
          <Reveal delay={120}>
            <p className="text-[16px] leading-[1.7] text-steel-600">
              PTFE is one of the most chemically resistant and thermally stable engineering polymers available. Our work
              is making that performance usable — the right grade, in the right form, made to the dimensions your
              equipment demands.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="text-[16px] leading-[1.7] text-steel-600">
              Based in {company.location.region}, {company.location.country}, we serve customers across India and
              international markets, with quotations in INR or USD and direct technical conversation from the first
              enquiry.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <Link href="/#engineering" className="group inline-flex items-center gap-2 border-b border-navy-900 pb-1 text-[14px] font-medium text-navy-900">
              Our engineering approach
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Categories() {
  return (
    <section id="products" className="bg-steel-50 py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          index={2}
          label="Product families"
          title={<>Five product families. One material discipline.</>}
          intro="From raw stock shapes to finished sealing elements — virgin and filled grades, standard sizes and parts made to drawing."
        />

        <ul className="mt-16 border-t border-navy-900 lg:mt-20">
          {categories.map((c, i) => {
            const list = productsInCategory(c.slug);
            const advanced = c.slug === "advanced-fluoropolymers" && !company.advancedFluoropolymersConfirmed;
            return (
              <Reveal as="li" key={c.slug} delay={i * 50} className="border-b border-steel-300">
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group grid grid-cols-12 items-center gap-x-6 gap-y-5 py-6 sm:py-7"
                >
                  <div className="relative col-span-12 aspect-[16/9] overflow-hidden bg-navy-900 sm:col-span-4 sm:aspect-[4/3] lg:col-span-3">
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:pl-4">
                    <p className="label text-signal">{c.index}</p>
                    <h3 className="display mt-3 text-[26px] leading-[1.1] text-navy-900 lg:text-[30px]">{c.name}</h3>
                    {advanced && <p className="label mt-3 text-steel-500">Available on enquiry</p>}
                  </div>
                  <div className="col-span-12 lg:col-span-3">
                    <p className="text-[15px] leading-[1.65] text-steel-600">{c.description}</p>
                    <p className="mt-3 text-[13px] text-steel-500">
                      {list.slice(0, 3).map((p) => p.name).join(" · ")}
                    </p>
                  </div>
                  <div className="col-span-12 flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-end lg:justify-center lg:gap-4">
                    <span className="label text-steel-500">
                      <span className="text-navy-900">{String(list.length).padStart(2, "0")}</span> products
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center border border-steel-300 text-navy-900 transition-colors duration-300 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const REASONS = [
  {
    t: "Application-led material selection",
    d: "We start from your media, temperature, pressure and motion — then recommend virgin, filled or modified PTFE accordingly, not the other way round.",
  },
  {
    t: "Made to your drawing",
    d: "Standard stock shapes or components machined to customer drawings and tolerances, from single prototypes to repeat batches.",
  },
  {
    t: "Virgin and filled grades from one source",
    d: "Glass, carbon, graphite, bronze and stainless-steel filled compounds alongside virgin PTFE, so one supplier covers the whole assembly.",
  },
  {
    t: "Honest technical data",
    d: "Property values are published as typical values and every recommendation is checked against the grade datasheet for your order.",
  },
  {
    t: "Quotations in INR or USD",
    d: "Clear commercial terms for domestic and export buyers, with your currency chosen at enquiry.",
  },
  {
    t: "A direct line to engineering",
    d: "Phone and WhatsApp straight to the team that reviews your requirement — no call centres, no ticket queues.",
  },
];

function WhyChoose() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionIndex index={3} label="Why FLUORONEX" />
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display mt-8 text-[34px] leading-[1.04] text-navy-900 sm:text-[44px] lg:text-[56px]">
                Specified with care. Supplied with precision.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-md text-[16px] leading-[1.65] text-steel-600">
                Fluoropolymer parts are often small line items that carry large consequences. We treat every enquiry as
                an engineering question first.
              </p>
            </Reveal>
          </div>
        </div>
        <ol className="col-span-12 border-t border-navy-900 lg:col-span-6 lg:col-start-7">
          {REASONS.map((r, i) => (
            <Reveal as="li" key={r.t} delay={i * 40} className="grid grid-cols-[56px_1fr] gap-x-4 border-b border-steel-200 py-8 sm:grid-cols-[88px_1fr]">
              <span className="label pt-1.5 text-steel-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-navy-900">{r.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-steel-600">{r.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Industries() {
  return (
    <section id="industries" className="bg-navy-900 py-24 text-white sm:py-32">
      <div className="container-x">
        <SectionHead
          dark
          index={4}
          label="Industries served"
          title={
            <>
              <Counter value={industries.length} /> industries.
              <span className="text-white/45"> One unforgiving requirement: reliability.</span>
            </>
          }
          intro="Wherever corrosive media, temperature extremes, friction or electrical insulation decide service life, PTFE is usually part of the answer."
        />

        <ul className="mt-16 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6">
          {industries.map((ind, i) => (
            <li key={ind.name} className="group relative aspect-square overflow-hidden bg-navy-900 sm:aspect-[4/5]">
              <Image
                src={ind.image}
                alt=""
                fill
                sizes="(min-width:1024px) 17vw, (min-width:640px) 33vw, 50vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,15,31,0.35)_0%,rgba(5,15,31,0)_30%,rgba(5,15,31,0.1)_55%,rgba(5,15,31,0.9)_100%)]" />
              <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
                <span className="label tabular-nums text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.01em] sm:text-[16px]">{ind.name}</h3>
                  <p className="mt-1.5 hidden text-[12px] leading-snug text-white/60 sm:block">{ind.note}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="relative aspect-square bg-navy-800 sm:aspect-[4/5]">
            <Link href="/#rfq" className="group flex h-full flex-col justify-between p-4 sm:p-5">
              <span className="label text-signal">Other</span>
              <div>
                <p className="text-[15px] font-semibold leading-snug sm:text-[16px]">Your application not listed?</p>
                <span className="mt-3 inline-flex items-center gap-2 text-[13px] text-white/70 group-hover:text-white">
                  Talk to us <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const STEPS = [
  { t: "Share the requirement", d: "Drawing, sample dimensions or simply the duty conditions." },
  { t: "Material & grade review", d: "We confirm the grade, stock form and machining approach with you." },
  { t: "Manufacture to drawing", d: "Parts are produced and checked against the agreed drawing." },
  { t: "Packing & dispatch", d: "Protected packing for domestic delivery or export." },
];

function Engineering() {
  return (
    <section id="engineering" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
        <Reveal className="col-span-12">
          <SectionIndex index={5} label="Engineering & custom solutions" />
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-7" delay={60}>
          <div className="relative aspect-[16/10] overflow-hidden bg-steel-100">
            <Image src={engineeringImg} alt="Machined PTFE valve seat on an engineering drawing beside a caliper" fill sizes="(min-width:1024px) 58vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
        </Reveal>
        <div className="col-span-12 lg:col-span-5 lg:pl-6">
          <Reveal delay={100}>
            <h2 className="display text-[34px] leading-[1.04] text-navy-900 sm:text-[44px]">Your drawing. Our material knowledge.</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-[16px] leading-[1.65] text-steel-600">
              Most PTFE parts are not catalogue items. Send a drawing or a worn sample&apos;s dimensions and we will
              propose the grade and quote the part.
            </p>
          </Reveal>
          <ol className="mt-10 border-t border-steel-200">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={180 + i * 50} className="grid grid-cols-[48px_1fr] border-b border-steel-200 py-5">
                <span className="label pt-1 text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[16px] font-semibold text-navy-900">{s.t}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-steel-600">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={400} className="mt-8">
            <p className="label text-steel-500">Accepted drawing formats</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["PDF", "DWG", "DXF", "STEP", "IGES", "JPG", "PNG"].map((f) => (
                <span key={f} className="border border-steel-300 px-2.5 py-1 font-mono text-[11px] tracking-wider text-navy-900">
                  {f}
                </span>
              ))}
            </div>
            <Link href="/#rfq" className="btn btn-dark group mt-8">
              Send your drawing
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const GRADES: { g: string; v: number[]; n: string }[] = [
  { g: "Virgin PTFE", v: [5, 2, 1, 5, 5], n: "Purest grade, maximum inertness" },
  { g: "Glass-filled", v: [4, 4, 3, 3, 4], n: "Avoid HF and strong alkalis" },
  { g: "Carbon-filled", v: [4, 4, 4, 3, 1], n: "Electrically conductive" },
  { g: "Graphite-filled", v: [5, 3, 3, 5, 2], n: "Soft mating surfaces" },
  { g: "Bronze-filled", v: [2, 5, 5, 3, 1], n: "Not for acids; high load" },
];
const COLS = ["Chemical", "Wear", "Creep", "Low friction", "Insulation"];

function Meter({ v }: { v: number }) {
  return (
    <span className="inline-flex gap-[3px]" aria-label={`${v} of 5`} role="img">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-[10px] w-[5px] ${i <= v ? "bg-navy-900" : "bg-steel-200"}`} />
      ))}
    </span>
  );
}

function Materials() {
  return (
    <section id="materials" className="bg-steel-50 py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          index={6}
          label="Material expertise"
          title={<>Choosing the grade is the engineering.</>}
          intro="Fillers change how PTFE behaves. This is how the common grades compare — a starting point for the conversation, not a substitute for the datasheet."
        />

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-20">
          <Reveal className="col-span-12 lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-900 lg:aspect-auto lg:h-full">
              <Image src={macroImg} alt="Close-up of PTFE material surface" fill sizes="(min-width:1024px) 33vw, 100vw" placeholder="blur" className="object-cover object-[30%_50%]" />
            </div>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-8" delay={80}>
            <div className="overflow-x-auto bg-white p-6 sm:p-8">
              <table className="spec-table min-w-[640px]">
                <caption className="sr-only">Indicative comparison of PTFE grades</caption>
                <thead>
                  <tr>
                    <th scope="col">Grade</th>
                    {COLS.map((c) => (
                      <th key={c} scope="col">{c}</th>
                    ))}
                    <th scope="col">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {GRADES.map((r) => (
                    <tr key={r.g}>
                      <th scope="row" className="!border-b !border-steel-200 !py-4 !font-sans !text-[14px] !normal-case !tracking-normal !text-navy-900 font-semibold">
                        {r.g}
                      </th>
                      {r.v.map((v, i) => (
                        <td key={i} className="!py-4"><Meter v={v} /></td>
                      ))}
                      <td className="!py-4 text-[13px] text-steel-600">{r.n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 text-[12px] leading-relaxed text-steel-500">
                Relative, indicative ratings for guidance only (5 = best in group). Verify against the grade datasheet for
                your application.
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-px bg-steel-200 sm:grid-cols-3">
              {[
                ["−200 to +260 °C", "Typical continuous service range, virgin PTFE"],
                ["≈ 2.1", "Typical dielectric constant at 1 MHz"],
                ["< 0.01 %", "Typical water absorption, 24 h"],
              ].map(([v, l]) => (
                <div key={l} className="bg-steel-50 p-6">
                  <dt className="display text-[26px] text-navy-900">{v}</dt>
                  <dd className="mt-2 text-[13px] leading-snug text-steel-500">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

// TODO (Dev): confirm these steps reflect actual QA practice. Do not add certifications until held.
const QA = [
  { t: "Material verification", d: "Grade and filler checked against the order before machining begins." },
  { t: "Dimensional inspection", d: "Critical dimensions measured against the agreed drawing and tolerances." },
  { t: "Visual & surface check", d: "Parts inspected for contamination, voids, cracks and surface finish." },
  { t: "Packing & identification", d: "Each lot is packed to protect edges and surfaces, and identified to the order." },
];

function Quality() {
  return (
    <section id="quality" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="order-2 col-span-12 lg:order-1 lg:col-span-5">
          <Reveal>
            <SectionIndex index={7} label="Quality assurance" />
          </Reveal>
          <Reveal delay={60}>
            <h2 className="display mt-8 text-[34px] leading-[1.04] text-navy-900 sm:text-[44px] lg:text-[52px]">
              Checked before it leaves. Every lot.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-steel-600">
              Quality in PTFE is mostly invisible — a void, a wrong filler, a dimension that creeps. Our checks are
              designed around exactly those failure points.
            </p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-px bg-steel-200 sm:grid-cols-2">
            {QA.map((q, i) => (
              <Reveal as="li" key={q.t} delay={160 + i * 50} className="bg-white p-6">
                <span className="label text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-[16px] font-semibold text-navy-900">{q.t}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{q.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="order-1 col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7" delay={80}>
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-900 lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <Image src={qualityImg} alt="White PTFE ring measured with a micrometer on a granite surface" fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Global() {
  return (
    <section id="global" className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <SectionIndex index={8} label="Global presence" dark />
          </Reveal>
          <Reveal delay={60}>
            <h2 className="display mt-8 text-[34px] leading-[1.04] sm:text-[44px] lg:text-[56px]">
              From Karnataka to the markets that build.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-white/60">
              Serving customers in India and abroad, with quotations in{" "}
              {company.currencies.join(" or ")}.
            </p>
          </Reveal>

          <ul className="mt-12 border-t border-white/15">
            {company.markets.map((m, i) => (
              <Reveal as="li" key={m.region} delay={140 + i * 50} className="grid grid-cols-[40px_1fr_auto] items-baseline border-b border-white/10 py-5">
                <span className="label tabular-nums text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[22px] sm:text-[26px]">{m.region}</span>
                <span className={`label ${i === 0 ? "text-signal" : "text-white/45"}`}>{m.role}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="col-span-12 lg:col-span-5 lg:col-start-8" delay={100}>
          <div className="relative aspect-[4/5] overflow-hidden bg-navy-900">
            <Image src={globalImg} alt="PTFE rods and sheets packed in an export crate" fill sizes="(min-width:1024px) 42vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-px bg-white/10">
            <div className="bg-navy-950 py-4 pr-4">
              <p className="label text-white/45">Currencies</p>
              <p className="mt-2 text-[18px] font-semibold">INR · USD</p>
            </div>
            <div className="bg-navy-950 py-4 pl-5">
              <p className="label text-white/45">Direct line</p>
              <a href={company.whatsapp.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-[18px] font-semibold hover:text-white/80">
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Featured() {
  const list = featuredProducts();
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          index={9}
          label="Featured products"
          title={<>Most requested.</>}
          aside={
            <Link href="/products" className="group mt-2 inline-flex items-center gap-2 self-start border-b border-navy-900 pb-1 text-[14px] font-medium text-navy-900 lg:self-end">
              View all {catalogueStats.productLines} products
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Rfq() {
  return (
    <section id="rfq" className="bg-steel-50 py-24 sm:py-32">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <Reveal>
            <SectionIndex index={10} label="Request for quotation" />
          </Reveal>
          <Reveal delay={60}>
            <h2 className="display mt-8 text-[34px] leading-[1.04] text-navy-900 sm:text-[44px] lg:text-[52px]">
              Request a quotation.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-[16px] leading-[1.65] text-steel-600">
              Tell us what you need. You receive an enquiry reference immediately; we come back with technical
              questions or a quotation in your chosen currency.
            </p>
          </Reveal>
          <Reveal delay={180} className="mt-10 space-y-px bg-steel-200">
            <a href={company.phone.tel} className="group flex items-center justify-between bg-steel-50 py-5 pr-2">
              <span>
                <span className="label block text-steel-500">Call</span>
                <span className="mt-1.5 block text-[18px] font-semibold text-navy-900">{company.phone.display}</span>
              </span>
              <Phone className="h-4 w-4 text-navy-900" />
            </a>
            <a href={company.whatsapp.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between bg-steel-50 py-5 pr-2">
              <span>
                <span className="label block text-steel-500">WhatsApp</span>
                <span className="mt-1.5 block text-[18px] font-semibold text-navy-900">{company.whatsapp.display}</span>
              </span>
              <WhatsApp className="h-5 w-5 text-navy-900" />
            </a>
            <div className="bg-steel-50 py-5">
              <span className="label block text-steel-500">Location</span>
              <span className="mt-1.5 block text-[18px] font-semibold text-navy-900">
                {company.location.region}, {company.location.country}
              </span>
            </div>
          </Reveal>
        </div>
        <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6" delay={100}>
          <div className="bg-white p-6 sm:p-10">
            <RfqForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
