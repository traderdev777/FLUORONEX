import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { categories, products } from "@/content/products";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "PTFE Product Catalogue",
  description: `${products.length} PTFE and fluoropolymer product lines across ${categories.length} families: stock shapes, machined components, sealing solutions, filled PTFE compounds and advanced fluoropolymers.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="container-x pt-[132px] pb-24">
        <nav aria-label="Breadcrumb" className="label text-steel-500">
          <Link href="/" className="hover:text-navy-900">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-900">Products</span>
        </nav>
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 pb-12">
          <h1 className="display col-span-12 text-[44px] leading-[1] text-navy-900 sm:text-[64px] lg:col-span-7 lg:text-[80px]">
            Product catalogue.
          </h1>
          <div className="col-span-12 flex flex-col justify-end gap-5 lg:col-span-4 lg:col-start-9">
            <p className="text-[16px] leading-[1.65] text-steel-600">
              {products.length} product lines across {categories.length} families. Standard sizes and parts made to your
              drawing, in virgin and filled grades.
            </p>
            <Link href="/#rfq" className="group inline-flex items-center gap-2 self-start border-b border-navy-900 pb-1 text-[14px] font-medium text-navy-900">
              Can&apos;t find it? Send a requirement
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <Suspense>
          <ProductsExplorer />
        </Suspense>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
    </>
  );
}
