import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  products,
  productBySlug,
  categoryBySlug,
  productsInCategory,
  productImage,
  productMetaImage,
  type Product,
} from "@/content/products";
import { company } from "@/content/company";
import { Gallery } from "@/components/Gallery";
import { ProductTile } from "@/components/ProductTile";
import { ProductCard } from "@/components/ProductCard";
import { RfqForm } from "@/components/RfqForm";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { absUrl, breadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight, Download, WhatsApp } from "@/components/Icons";

type Params = { slug: string };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  const cat = categoryBySlug(p.category)!;
  return {
    title: `${p.name} — ${cat.short}`,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} | FLUORONEX`, description: p.summary, images: [{ url: productMetaImage(p).src }] },
  };
}

const ratingTone: Record<string, string> = {
  Excellent: "text-navy-900",
  Good: "text-navy-700",
  Limited: "text-steel-600",
  "Not recommended": "text-signal",
};

function Block({ id, index, title, note, children }: { id: string; index: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-32 grid-cols-12 gap-x-6 gap-y-8 border-t border-steel-200 py-16 sm:py-20">
      <div className="col-span-12 lg:col-span-4">
        <p className="label text-signal">{index}</p>
        <h2 className="display mt-3 text-[28px] leading-[1.1] text-navy-900 sm:text-[34px]">{title}</h2>
        {note && <div className="mt-4 max-w-xs text-[13px] leading-relaxed text-steel-500">{note}</div>}
      </div>
      <div className="col-span-12 lg:col-span-8">{children}</div>
    </section>
  );
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const cat = categoryBySlug(product.category)!;
  const d = product.detail;
  const own = productImage(product);
  const gallery = product.gallery ?? (own ? [{ src: own, alt: product.name }] : []);
  const related: Product[] = d
    ? d.related.map((s) => productBySlug(s)).filter((x): x is Product => !!x).slice(0, 4)
    : productsInCategory(product.category).filter((x) => x.slug !== product.slug).slice(0, 4);
  const unconfirmed = product.category === "advanced-fluoropolymers" && !company.advancedFluoropolymersConfirmed;

  const nav = d
    ? [
        ["overview", "Overview"],
        ["properties", "Properties"],
        ["grades", "Grades"],
        ["dimensions", "Dimensions"],
        ["applications", "Applications"],
        ["chemical", "Chemical resistance"],
        ["enquiry", "Enquiry"],
      ]
    : [];

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    category: cat.name,
    image: gallery.length ? gallery.map((g) => absUrl(g.src.src)) : [absUrl(productMetaImage(product).src)],
    url: absUrl(`/products/${product.slug}`),
    brand: { "@type": "Brand", name: company.name },
    manufacturer: { "@type": "Organization", name: company.name },
    material: product.category === "advanced-fluoropolymers" ? product.name : "PTFE (polytetrafluoroethylene)",
  };

  return (
    <>
      {/* Head */}
      <section className="container-x pt-[120px]">
        <nav aria-label="Breadcrumb" className="label text-steel-500">
          <Link href="/" className="hover:text-navy-900">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-navy-900">Products</Link>
          <span className="mx-2">/</span>
          <Link href={`/products?category=${cat.slug}`} className="hover:text-navy-900">{cat.short}</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-900">{product.name}</span>
        </nav>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 pb-16 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-7">
            {gallery.length ? (
              <Gallery images={gallery} />
            ) : (
              <div className="relative aspect-[4/3]">
                <ProductTile product={product} large />
              </div>
            )}
          </div>
          <div className="col-span-12 flex flex-col lg:col-span-5">
            <p className="label text-steel-500">
              <span className="text-signal">{cat.index}</span> · {cat.name}
            </p>
            <h1 className="display mt-5 text-[44px] leading-[0.98] text-navy-900 sm:text-[60px]">{product.name}</h1>
            <p className="mt-6 text-[17px] leading-[1.6] text-steel-600">{product.summary}</p>
            {unconfirmed && <p className="label mt-4 text-steel-500">Available on enquiry</p>}

            {d && (
              <dl className="mt-10 grid grid-cols-2 border-t border-navy-900">
                <div className="border-b border-r border-steel-200 py-5 pr-4">
                  <dt className="label text-steel-500">Service temperature</dt>
                  <dd className="mt-2 text-[18px] font-semibold text-navy-900">{d.temperature.min} to {d.temperature.max}</dd>
                </div>
                <div className="border-b border-steel-200 py-5 pl-5">
                  <dt className="label text-steel-500">Grades</dt>
                  <dd className="mt-2 text-[18px] font-semibold text-navy-900">Virgin &amp; {d.grades.length - 1} filled</dd>
                </div>
                <div className="border-b border-r border-steel-200 py-5 pr-4">
                  <dt className="label text-steel-500">Forms</dt>
                  <dd className="mt-2 text-[18px] font-semibold text-navy-900">Extruded · Moulded</dd>
                </div>
                <div className="border-b border-steel-200 py-5 pl-5">
                  <dt className="label text-steel-500">Supply</dt>
                  <dd className="mt-2 text-[18px] font-semibold text-navy-900">Stock sizes · Cut to size</dd>
                </div>
              </dl>
            )}

            {!d && (
              <ul className="mt-10 border-t border-navy-900">
                {product.applications.map((a) => (
                  <li key={a} className="flex items-center justify-between border-b border-steel-200 py-4 text-[15px] text-navy-900">
                    {a}
                    <span className="label text-steel-400">Application</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#enquiry" className="btn btn-primary group">
                Request a Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`${company.whatsapp.url}?text=${encodeURIComponent(`Hello FLUORONEX, I have an enquiry about ${product.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <WhatsApp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky section nav */}
      {d && (
        <div className="sticky top-16 z-30 border-y border-steel-200 bg-white">
          <nav aria-label="On this page" className="container-x flex gap-8 overflow-x-auto [scrollbar-width:none]">
            {nav.map(([id, l]) => (
              <a key={id} href={`#${id}`} className="shrink-0 py-4 text-[13px] font-medium text-steel-600 hover:text-navy-900">
                {l}
              </a>
            ))}
          </nav>
        </div>
      )}

      <div className="container-x">
        {d ? (
          <>
            <Block id="overview" index="01" title="Overview">
              <div className="max-w-2xl space-y-5 text-[17px] leading-[1.7] text-steel-600">
                {d.overview.map((t, i) => (
                  <p key={i} className={i === 0 ? "text-navy-900" : ""}>{t}</p>
                ))}
              </div>
              <ul className="mt-14 grid grid-cols-1 gap-x-10 border-t border-navy-900 sm:grid-cols-2">
                {d.features.map((f, i) => (
                  <Reveal as="li" key={f.title} delay={i * 40} className="border-b border-steel-200 py-6">
                    <p className="label text-steel-400 tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-2 text-[17px] font-semibold text-navy-900">{f.title}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{f.text}</p>
                  </Reveal>
                ))}
              </ul>
            </Block>

            <Block
              id="properties"
              index="02"
              title="Typical properties"
              note={<><span className="font-semibold text-signal">Typical values – verify against grade datasheet.</span> Virgin PTFE, measured on standard test specimens. Filled grades differ.</>}
            >
              <div className="overflow-x-auto">
                <table className="spec-table min-w-[560px]">
                  <caption className="sr-only">Typical properties of virgin PTFE rod — typical values, verify against grade datasheet</caption>
                  <thead>
                    <tr>
                      <th scope="col">Property</th>
                      <th scope="col">Test method</th>
                      <th scope="col">Unit</th>
                      <th scope="col" className="text-right">Typical value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.properties.map((r) => (
                      <tr key={r.property}>
                        <td className="font-medium text-navy-900">{r.property}</td>
                        <td className="font-mono text-[12px] text-steel-500">{r.standard ?? "—"}</td>
                        <td className="text-steel-600">{r.unit}</td>
                        <td className="text-right font-mono text-[13px] text-navy-900 tabular-nums">{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block id="grades" index="03" title="Grades" note="Filler percentages shown are common industry compositions. Confirm the exact grade for your order.">
              <div className="overflow-x-auto">
                <table className="spec-table min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">Grade</th>
                      <th scope="col">Composition</th>
                      <th scope="col">Character</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.grades.map((g, i) => (
                      <tr key={g.name}>
                        <td className="whitespace-nowrap font-semibold text-navy-900">
                          {i === 0 && <span className="mr-2 inline-block h-[7px] w-[7px] bg-signal align-middle" />}
                          {g.name}
                        </td>
                        <td className="text-steel-600">{g.composition}</td>
                        <td className="text-steel-600">{g.character}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block id="dimensions" index="04" title="Standard & custom dimensions" note="Ranges are indicative. Confirm available sizes and tolerances with our team for each order.">
              <div className="overflow-x-auto">
                <table className="spec-table min-w-[520px]">
                  <thead>
                    <tr>
                      <th scope="col">Form</th>
                      <th scope="col">Range</th>
                      <th scope="col" className="text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.dimensions.map((r) => (
                      <tr key={r.form}>
                        <td className="font-medium text-navy-900">{r.form}</td>
                        <td className="font-mono text-[13px] text-navy-900">{r.range}</td>
                        <td className="text-right"><span className="label text-steel-500">{r.note}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block id="applications" index="05" title="Applications">
              <ul className="grid grid-cols-1 gap-px bg-steel-200 sm:grid-cols-2">
                {d.applicationsLong.map((a) => (
                  <li key={a.sector} className="bg-white p-6">
                    <p className="text-[16px] font-semibold text-navy-900">{a.sector}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-steel-600">{a.uses}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="chemical" index="06" title="Chemical resistance & temperature" note={d.chemicalNote}>
              <div className="overflow-x-auto">
                <table className="spec-table min-w-[520px]">
                  <thead>
                    <tr>
                      <th scope="col">Medium</th>
                      <th scope="col">Rating</th>
                      <th scope="col">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.chemical.map((c) => (
                      <tr key={c.medium}>
                        <td className="text-navy-900">{c.medium}</td>
                        <td className={`whitespace-nowrap font-semibold ${ratingTone[c.rating]}`}>{c.rating}</td>
                        <td className="text-[13px] text-steel-500">{c.note ?? ""}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-14">
                <p className="label text-steel-500">Typical continuous service temperature</p>
                <TempScale min={-200} max={260} />
                <p className="mt-5 max-w-xl text-[13px] leading-relaxed text-steel-500">{d.temperature.note}</p>
              </div>
            </Block>

            <section className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-steel-200 py-16">
              <div className="col-span-12 flex flex-col justify-between gap-6 bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
                <div>
                  <p className="label text-white/50">Datasheet</p>
                  <p className="mt-3 text-[22px] font-semibold">{product.name} — technical datasheet (PDF)</p>
                  <p className="mt-2 text-[14px] text-white/55">Grade-specific datasheets are issued on request.</p>
                </div>
                {/* TODO: replace with real datasheet PDF link when available */}
                <a href="#enquiry" className="btn btn-light shrink-0">
                  <Download /> Request datasheet
                </a>
              </div>
            </section>
          </>
        ) : (
          <section className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-steel-200 py-16">
            <div className="col-span-12 lg:col-span-4">
              <p className="label text-signal">Technical data</p>
              <h2 className="display mt-3 text-[28px] leading-[1.1] text-navy-900 sm:text-[34px]">Specification on request.</h2>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <p className="max-w-2xl text-[16px] leading-[1.7] text-steel-600">
                Detailed properties, grades and size ranges for {product.name} are confirmed per enquiry against the
                relevant grade datasheet. Share your application and dimensions and we will advise.
              </p>
              <a href="#enquiry" className="btn btn-dark mt-8">
                <Download /> Request datasheet
              </a>
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="border-t border-steel-200 py-16 sm:py-20">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[28px] text-navy-900 sm:text-[34px]">Related products</h2>
              <Link href={`/products?category=${cat.slug}`} className="group hidden items-center gap-2 text-[14px] font-medium text-navy-900 sm:inline-flex">
                All {cat.short} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Inline enquiry */}
      <section id="enquiry" className="scroll-mt-28 bg-steel-50 py-20 sm:py-28">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-signal">Enquiry</p>
            <h2 className="display mt-3 text-[34px] leading-[1.05] text-navy-900 sm:text-[44px]">Enquire about {product.name}.</h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-steel-600">
              Share size, grade and quantity. You will receive an enquiry reference immediately.
            </p>
            <p className="mt-8 text-[14px] text-steel-600">
              Or call <a href={company.phone.tel} className="font-semibold text-navy-900">{company.phone.display}</a>
            </p>
          </div>
          <div className="col-span-12 bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <RfqForm compact defaultProduct={product.slug} />
          </div>
        </div>
      </section>

      <JsonLd data={productLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
    </>
  );
}

function TempScale({ min, max }: { min: number; max: number }) {
  const lo = -273;
  const hi = 350;
  const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const ticks = [-250, -200, -100, 0, 100, 200, 260, 327];
  return (
    <div className="mt-6">
      <div className="relative h-10">
        <div className="absolute inset-x-0 top-1/2 h-px bg-steel-300" />
        <div className="absolute top-1/2 h-[6px] -translate-y-1/2 bg-navy-900" style={{ left: `${pct(min)}%`, width: `${pct(max) - pct(min)}%` }} />
        <div className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-signal" style={{ left: `${pct(327)}%` }} />
      </div>
      <div className="relative h-5">
        {ticks.map((t) => (
          <span
            key={t}
            className={`absolute -translate-x-1/2 font-mono text-[11px] tabular-nums ${t === min || t === max ? "text-navy-900" : t === 327 ? "text-signal" : "text-steel-400"} ${t === -250 || t === 100 ? "hidden sm:inline" : ""}`}
            style={{ left: `${pct(t)}%` }}
          >
            {t > 0 ? `+${t}` : t}°
          </span>
        ))}
      </div>
      <p className="mt-2 text-right font-mono text-[11px] text-signal">≈ 327 °C melting point</p>
    </div>
  );
}
