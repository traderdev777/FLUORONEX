import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/renders/hero-machined-ptfe.webp";
import macroImg from "@/assets/renders/ptfe-macro.webp";
import qualityImg from "@/assets/renders/quality.webp";
import { categories, productsInCategory } from "@/content/products";
import { company, hasValue } from "@/content/company";
import { Reveal } from "@/components/Reveal";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About — PTFE & Fluoropolymer Supplier, Bengaluru",
  description:
    "FLUORONEX supplies PTFE and fluoropolymer stock shapes, precision-machined components, sealing products and filled PTFE compounds from Bengaluru, India, to buyers in India and international markets.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About FLUORONEX", url: "/about" },
};

const WORKFLOW = [
  {
    t: "Enquiry",
    d: "A drawing, a sample's dimensions, or a line on a bill of materials. Tell us the medium, temperature and load if you know them.",
  },
  {
    t: "Technical review",
    d: "We check the grade against the duty — chemistry, temperature, pressure, mating surface — and raise anything that does not add up before pricing it.",
  },
  {
    t: "Quotation",
    d: "A written quotation in INR or USD stating grade, form, dimensions, quantity and lead time, so there is no ambiguity about what will arrive.",
  },
  {
    t: "Supply",
    d: "Material or parts supplied against the agreed specification, packed for the journey, with the documentation agreed at quotation.",
  },
];

const PRINCIPLES = [
  {
    k: "Material honesty",
    lead: "PTFE is not the answer to every problem, and we will say so.",
    body: "Virgin PTFE creeps under sustained load; glass-filled grades do not belong in hydrofluoric acid; bronze-filled PTFE should not see strong acids. If the grade you asked for is wrong for the duty, you hear it from us before you hear it from the plant.",
  },
  {
    k: "Technical support",
    lead: "A conversation about the application, not only the price.",
    body: "Most enquiries improve with three more facts — the medium, the temperature, the mating surface. We ask for them, explain why they matter, and recommend a grade on that basis rather than defaulting to the cheapest option.",
  },
  {
    k: "Documentation",
    lead: "Numbers you can rely on, labelled for what they are.",
    body: "Property data on this site is marked as typical and must be checked against the grade datasheet. Quotations state grade, form and dimensions explicitly, and the documentation that will accompany a supply is agreed before the order, not after.",
  },
];

export default function AboutPage() {
  const loc = company.location;
  const address = [loc.streetAddress, `${loc.city} ${loc.postalCode}`, `${loc.region}, ${loc.country}`].filter(hasValue);
  const glance: [string, string][] = [
    ["Headquarters", `${loc.city}, ${loc.region}, ${loc.country}`],
    ...(hasValue(company.foundedYear) ? ([["Established", company.foundedYear]] as [string, string][]) : []),
    ["Materials", "PTFE, filled PTFE, modified PTFE & fluoropolymers"],
    ["Supply", "Stock shapes · machined parts · sealing · compounds"],
    ["Buyers", "India & international"],
    ["Quotations", company.currencies.join(" / ")],
    ...(company.certifications.length ? ([["Certifications", company.certifications.join(", ")]] as [string, string][]) : []),
  ];

  return (
    <>
      {/* ---------------------------------------------------------- Head */}
      <section className="container-x pt-[132px]">
        <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 pb-14 sm:pb-20">
          <h1 className="hero-in display col-span-12 text-[42px] leading-[1] text-navy-900 sm:text-[64px] lg:col-span-9 lg:text-[84px] lg:leading-[0.96]">
            One material family.
            <br />
            <span className="text-steel-400">Taken seriously.</span>
          </h1>
          <p className="hero-in col-span-12 max-w-xl text-[17px] leading-[1.65] text-steel-600 lg:col-span-6" style={{ animationDelay: "120ms" }}>
            FLUORONEX is a {loc.city}-based supplier of PTFE and fluoropolymer products — stock shapes, machined
            components, sealing products and filled compounds — for manufacturers and plant operators in India and
            abroad.
          </p>
        </div>
      </section>

      <Reveal className="container-x">
        <figure>
          <div className="relative aspect-[16/10] overflow-hidden bg-navy-950 sm:aspect-[21/9]">
            <Image src={heroImg} alt="Precision-machined white PTFE components on a dark steel surface" fill priority sizes="(min-width:1360px) 1264px, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <figcaption className="label mt-3 flex justify-between text-steel-400">
            <span>Machined PTFE</span>
            <span>Illustrative render</span>
          </figcaption>
        </figure>
      </Reveal>

      {/* ---------------------------------------------------------- Who */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <p className="label text-signal">Who we are</p>
            </Reveal>
            <Reveal delay={60}>
              <p className="display mt-6 text-[26px] leading-[1.22] text-navy-900 sm:text-[34px]">
                We work with one family of materials — PTFE and the fluoropolymers around it — so that the person
                quoting your part understands why it might fail.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8 text-[16px] leading-[1.75] text-steel-600 sm:grid-cols-2">
              <Reveal delay={100}>
                <p>
                  Our range runs from raw stock — sheets, rods, tubes, films, tapes and powders — to components
                  machined to customer drawings, and from flat gaskets to envelope gaskets, packings and bellows for
                  sealing duties.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <p>
                  Where virgin PTFE is not enough, we offer glass, carbon, graphite, bronze, stainless-steel filled and
                  modified grades, selected for wear, creep and thermal behaviour in the application at hand.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="label text-steel-500">At a glance</p>
            <dl className="mt-4 border-t border-navy-900">
              {glance.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-4 border-b border-steel-200 py-4">
                  <dt className="label pt-[3px] text-steel-500">{k}</dt>
                  <dd className="text-[15px] leading-snug text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- How we work */}
      <section className="bg-navy-950 py-24 text-white sm:py-32">
        <div className="container-x">
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <Reveal className="col-span-12 lg:col-span-6">
              <p className="label text-white/50">How we work</p>
              <h2 className="display mt-5 text-[34px] leading-[1.04] sm:text-[48px]">From enquiry to supply, in four steps.</h2>
            </Reveal>
            <Reveal className="col-span-12 flex items-end lg:col-span-4 lg:col-start-9" delay={80}>
              <p className="text-[15px] leading-[1.7] text-white/60">
                The same sequence whether you need one machined seat or a pallet of rod. The technical review is never
                skipped.
              </p>
            </Reveal>
          </div>

          <ol className="relative mt-16 grid grid-cols-1 gap-y-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-x-10">
            <span aria-hidden className="absolute inset-x-0 top-[7px] hidden h-px bg-white/15 lg:block" />
            {WORKFLOW.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 90} className="relative">
                <span aria-hidden className="relative block h-[15px] w-[15px] border border-white/40 bg-navy-950">
                  <span className={`absolute inset-[4px] ${i === 1 ? "bg-signal" : "bg-white/70"}`} />
                </span>
                <p className="display mt-8 text-[64px] leading-none text-white/[0.12] tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-[20px] font-semibold tracking-[-0.01em]">{s.t}</p>
                <p className="mt-3 max-w-xs text-[14px] leading-[1.7] text-white/60">{s.d}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-16 border-t border-white/10 pt-8" delay={120}>
            <Link href="/custom-engineering" className="group inline-flex items-center gap-2 text-[14px] font-medium text-white">
              Parts made to drawing — see the custom engineering process
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- What we make */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <Reveal className="col-span-12 lg:col-span-5">
            <p className="label text-signal">What we make</p>
            <h2 className="display mt-5 text-[34px] leading-[1.04] text-navy-900 sm:text-[48px]">Five product families.</h2>
          </Reveal>
          <Reveal className="col-span-12 flex items-end lg:col-span-4 lg:col-start-9" delay={80}>
            <Link href="/products" className="group inline-flex items-center gap-2 border-b border-navy-900 pb-1 text-[14px] font-medium text-navy-900">
              Full catalogue
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-navy-900">
          {categories.map((c, i) => {
            const n = productsInCategory(c.slug).length;
            const onEnquiry = c.slug === "advanced-fluoropolymers" && !company.advancedFluoropolymersConfirmed;
            return (
              <Reveal as="li" key={c.slug} delay={i * 50} className="border-b border-steel-200">
                <Link href={`/products?category=${c.slug}`} className="group grid grid-cols-12 items-center gap-x-6 gap-y-3 py-7 sm:py-8">
                  <span className="label col-span-2 text-signal sm:col-span-1">{c.index}</span>
                  <span className="col-span-10 text-[22px] font-semibold leading-tight tracking-[-0.015em] text-navy-900 sm:col-span-6 sm:text-[28px] lg:col-span-4">
                    {c.short}
                  </span>
                  <span className="col-span-12 text-[14px] leading-relaxed text-steel-600 sm:col-span-5 sm:col-start-2 lg:col-span-3 lg:col-start-auto">
                    {c.description}
                  </span>
                  <span className="label col-span-6 whitespace-nowrap text-steel-500 sm:col-span-3 sm:col-start-8 lg:col-span-2 lg:col-start-auto lg:text-right">
                    {onEnquiry ? "On enquiry" : `${n} lines`}
                  </span>
                  <span className="relative col-span-6 hidden aspect-[4/3] overflow-hidden bg-steel-100 sm:col-span-2 sm:block lg:col-span-2">
                    <Image src={c.image} alt="" fill sizes="160px" placeholder="blur" className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-105" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* ---------------------------------------------------------- Principles */}
      <section className="bg-steel-50 py-24 sm:py-32">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="label text-signal">Principles</p>
                <h2 className="display mt-5 text-[34px] leading-[1.04] text-navy-900 sm:text-[44px]">What you can hold us to.</h2>
              </Reveal>
              <Reveal delay={80} className="mt-10 hidden lg:block">
                <div className="relative aspect-[4/5] overflow-hidden bg-navy-900">
                  <Image src={qualityImg} alt="White PTFE ring measured with a micrometer on a granite surface" fill sizes="30vw" placeholder="blur" className="object-cover" />
                </div>
              </Reveal>
            </div>
          </div>
          <ol className="col-span-12 lg:col-span-7 lg:col-start-6">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.k} delay={i * 60} className="border-t border-steel-300 py-10 first:border-navy-900 first:pt-8 sm:py-12">
                <p className="label text-steel-500">
                  <span className="text-navy-900 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mx-3">—</span>
                  {p.k}
                </p>
                <p className="display mt-5 text-[24px] leading-[1.2] text-navy-900 sm:text-[30px]">{p.lead}</p>
                <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-steel-600">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- Where */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 md:col-span-5">
            <div className="relative aspect-square overflow-hidden bg-navy-900">
              <Image src={macroImg} alt="Close-up of a skived PTFE edge" fill sizes="(min-width:768px) 40vw, 100vw" placeholder="blur" className="object-cover" />
            </div>
          </Reveal>
          <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="label text-signal">Where we are</p>
              <h2 className="display mt-5 text-[34px] leading-[1.04] text-navy-900 sm:text-[44px]">{loc.city}, India.</h2>
              <p className="mt-6 max-w-md text-[16px] leading-[1.7] text-steel-600">
                Our office is in {loc.city}. We quote and supply to customers across India and to international buyers,
                in {company.currencies.join(" or ")}.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <address className="border-t border-navy-900 pt-6 text-[15px] not-italic leading-[1.7] text-navy-900">
                {address.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-dark group">
                  Contact us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/technical-library" className="btn btn-outline">Technical library</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
