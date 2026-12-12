import Link from "next/link";
import { categories } from "@/content/products";
import { company, hasValue } from "@/content/company";
import { Wordmark } from "./Wordmark";
import { ArrowUpRight } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x pt-20 pb-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-b border-white/10 pb-16">
          <div className="col-span-12 lg:col-span-4">
            <Wordmark />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/55">
              Industrial PTFE products and precision fluoropolymer solutions, supplied from {company.location.region},{" "}
              {company.location.country} to customers in India and international markets.
            </p>
          </div>

          <div className="col-span-6 sm:col-span-4 lg:col-span-3">
            <p className="label text-white/40">Products</p>
            <ul className="mt-5 space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="link-underline text-[14px] text-white/75 hover:text-white">
                    {c.short}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="link-underline text-[14px] text-white">
                  Full catalogue
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <p className="label text-white/40">Company</p>
            <ul className="mt-5 space-y-2.5">
              {[
                ["About", "/about"],
                ["Custom Engineering", "/custom-engineering"],
                ["Technical Library", "/technical-library"],
                ["Industries", "/#industries"],
                ["Quality", "/#quality"],
                ["Global", "/#global"],
                ["Contact", "/contact"],
                ["Request a Quote", "/#rfq"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="link-underline text-[14px] text-white/75 hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <p className="label text-white/40">Contact</p>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              <li>
                <a href={company.phone.tel} className="link-underline text-white/75 hover:text-white">
                  {company.phone.display}
                </a>
              </li>
              <li>
                <a href={company.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/75 hover:text-white">
                  WhatsApp <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              {hasValue(company.email) && (
                <li>
                  <a href={`mailto:${company.email}`} className="link-underline text-white/75 hover:text-white">
                    {company.email}
                  </a>
                </li>
              )}
              <li className="pt-2 text-white/45">
                {hasValue(company.location.streetAddress) && (
                  <>
                    {company.location.streetAddress}
                    <br />
                  </>
                )}
                {hasValue(company.location.city) && (
                  <>
                    {company.location.city} {hasValue(company.location.postalCode) && company.location.postalCode}
                    <br />
                  </>
                )}
                {company.location.region}, {company.location.country}
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="display select-none pt-12 text-[17vw] leading-[0.8] tracking-[-0.05em] text-white/[0.04] lg:text-[200px]"
        >
          FLUORONEX
        </div>

        <div className="mt-10 flex flex-col gap-3 text-[12px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {hasValue(company.legalName) ? company.legalName : company.name}. All rights reserved.
            {hasValue(company.gstin) && <> · GSTIN {company.gstin}</>}
          </p>
          <p>Technical data are typical values for guidance only — verify against grade datasheets.</p>
        </div>
      </div>
    </footer>
  );
}
