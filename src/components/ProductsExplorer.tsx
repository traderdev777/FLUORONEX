"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, products } from "@/content/products";
import { ProductCard } from "./ProductCard";
import { Search, Close } from "./Icons";

export function ProductsExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("category") ?? "";
  const [cat, setCat] = useState(categories.some((c) => c.slug === initial) ? initial : "");
  const [q, setQ] = useState(params.get("q") ?? "");

  useEffect(() => {
    const sp = new URLSearchParams();
    if (cat) sp.set("category", cat);
    if (q) sp.set("q", q);
    const qs = sp.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }, [cat, q, router]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (!needle) return true;
      return [p.name, p.summary, ...p.applications].join(" ").toLowerCase().includes(needle);
    });
  }, [cat, q]);

  const tab = (active: boolean) =>
    `relative h-11 shrink-0 whitespace-nowrap px-1 text-[14px] font-medium transition-colors ${
      active ? "text-navy-900" : "text-steel-500 hover:text-navy-900"
    }`;

  return (
    <>
      <div className="sticky top-16 z-30 -mx-5 border-b border-steel-200 bg-white/[0.98] px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-6 overflow-x-auto px-1 [scrollbar-width:none]" role="tablist" aria-label="Filter by category">
            <button role="tab" aria-selected={!cat} className={tab(!cat)} onClick={() => setCat("")}>
              All <span className="text-steel-400">{products.length}</span>
              {!cat && <span className="absolute inset-x-0 -bottom-3 h-[2px] bg-signal" />}
            </button>
            {categories.map((c) => {
              const n = products.filter((p) => p.category === c.slug).length;
              const active = cat === c.slug;
              return (
                <button key={c.slug} role="tab" aria-selected={active} className={tab(active)} onClick={() => setCat(c.slug)}>
                  {c.short} <span className="text-steel-400">{n}</span>
                  {active && <span className="absolute inset-x-0 -bottom-3 h-[2px] bg-signal" />}
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              className="field h-11 pl-10 pr-9"
              type="search"
            />
            {q && (
              <button aria-label="Clear search" onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 hover:text-navy-900">
                <Close className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <p className="label mt-10 text-steel-500" aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
        {cat && ` · ${categories.find((c) => c.slug === cat)?.name}`}
      </p>

      {results.length ? (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-steel-200 p-10">
          <p className="text-[16px] text-navy-900">No products match “{q}”.</p>
          <p className="mt-2 text-[14px] text-steel-600">Most PTFE parts are made to drawing — send us your requirement instead.</p>
        </div>
      )}
    </>
  );
}
