import type { Metadata } from "next";
import Link from "next/link";
import { company, hasValue } from "@/content/company";
import { Reveal } from "@/components/Reveal";
import { Breadcrumb } from "@/components/Breadcrumb";
import { RfqForm } from "@/components/RfqForm";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact — Sales, Technical & General Enquiries",
  description: `Contact FLUORONEX in ${company.location.city}: email ${company.email}, phone and WhatsApp ${company.phone.display}. Office at ${company.location.streetAddress}, ${company.location.city} ${company.location.postalCode}.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact FLUORONEX", url: "/contact" },
};

export default function ContactPage() {
  const loc = company.location;
  const addressLines = [loc.streetAddress, `${loc.city} ${loc.postalCode}`, `${loc.region}, ${loc.country}`].filter(hasValue);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    [loc.streetAddress, loc.city, loc.postalCode, loc.country].filter(hasValue).join(", "),
  )}`;

  const channels: { k: string; v: string; href: string; action: string; external?: boolean }[] = [
    ...(hasValue(company.email) ? [{ k: "Email", v: company.email, href: `mailto:${company.email}`, action: "Write" }] : []),
    { k: "Phone", v: company.phone.display, href: company.phone.tel, action: "Call" },
    { k: "WhatsApp", v: company.whatsapp.display, href: `${company.whatsapp.url}?text=${encodeURIComponent(company.whatsapp.prefill)}`, action: "Chat", external: true },
  ];

  return (
    <>
      <section className="container-x pt-[132px] pb-24 sm:pb-32">
        <Breadcrumb items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-16 lg:gap-x-12">
          {/* Left: channels */}
          <div className="col-span-12 lg:col-span-6">
            <h1 className="hero-in display text-[48px] leading-[0.98] text-navy-900 sm:text-[72px] lg:text-[88px]">
              Talk to us.
            </h1>
            <p className="hero-in mt-7 max-w-md text-[17px] leading-[1.65] text-steel-600" style={{ animationDelay: "120ms" }}>
              Sales, technical questions and enquiries from India or abroad. A direct line is usually the quickest way
              to a grade recommendation.
            </p>

            <ul className="mt-14 border-t border-navy-900">
              {channels.map((c, i) => (
                <Reveal as="li" key={c.k} delay={i * 60} className="border-b border-steel-200">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[96px_1fr_auto] items-baseline gap-x-4 py-6 sm:grid-cols-[120px_1fr_auto]"
                  >
                    <span className="label text-steel-500">{c.k}</span>
                    <span className="break-all text-[19px] font-semibold tracking-[-0.01em] text-navy-900 sm:break-normal sm:text-[24px]">{c.v}</span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-steel-600 group-hover:text-navy-900">
                      <span className="hidden sm:inline">{c.action}</span>
                      {c.external ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
                    </span>
                  </a>
                </Reveal>
              ))}
              <Reveal as="li" delay={200} className="grid grid-cols-[96px_1fr] gap-x-4 border-b border-steel-200 py-6 sm:grid-cols-[120px_1fr]">
                <span className="label pt-[5px] text-steel-500">Office</span>
                <div>
                  <address className="text-[17px] not-italic leading-[1.55] text-navy-900">
                    {addressLines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex items-center gap-1.5 border-b border-navy-900 pb-0.5 text-[13px] font-medium text-navy-900">
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
              {hasValue(company.hours) && (
                <li className="grid grid-cols-[96px_1fr] gap-x-4 border-b border-steel-200 py-6 sm:grid-cols-[120px_1fr]">
                  <span className="label pt-[5px] text-steel-500">Hours</span>
                  <span className="text-[17px] text-navy-900">{company.hours}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Right: form */}
          <div className="col-span-12 lg:col-span-6">
            <div className="border border-steel-200 bg-steel-50 p-6 sm:p-10 lg:mt-3">
              <p className="label text-signal">General enquiry</p>
              <h2 className="display mt-4 text-[28px] leading-[1.08] text-navy-900 sm:text-[34px]">Send a message.</h2>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-steel-600">
                For quotations with quantities, use the{" "}
                <Link href="/#rfq" className="font-medium text-navy-900 underline underline-offset-2">quote form</Link>; for parts to
                drawing, the{" "}
                <Link href="/custom-engineering#drawing-enquiry" className="font-medium text-navy-900 underline underline-offset-2">drawing upload</Link>.
              </p>
              <div className="mt-8 border-t border-steel-200 pt-8">
                <RfqForm variant="general" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Routing strip */}
      <section className="border-t border-steel-200 bg-white">
        <div className="container-x grid grid-cols-1 md:grid-cols-3">
          {[
            { k: "Have a drawing?", v: "Upload it for a grade recommendation and quotation.", href: "/custom-engineering", l: "Custom engineering" },
            { k: "Know the product?", v: "Browse stock shapes, machined parts, sealing and filled grades.", href: "/products", l: "Product catalogue" },
            { k: "Still choosing a grade?", v: "Typical properties, comparisons and a filler guide.", href: "/technical-library", l: "Technical library" },
          ].map((r, i) => (
            <Reveal key={r.href} delay={i * 60} className={`border-steel-200 py-10 md:px-8 md:first:pl-0 ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}>
              <Link href={r.href} className="group block">
                <p className="text-[18px] font-semibold text-navy-900">{r.k}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{r.v}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-navy-900">
                  {r.l}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
