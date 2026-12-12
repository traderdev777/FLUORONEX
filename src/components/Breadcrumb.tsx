import Link from "next/link";
import { Fragment } from "react";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Visible breadcrumb + matching BreadcrumbList JSON-LD. Last item is the current page. */
export function Breadcrumb({ items, dark = false }: { items: { name: string; path: string }[]; dark?: boolean }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`label ${dark ? "text-white/50" : "text-steel-500"}`}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={it.path}>
              {i > 0 && <span className="mx-2">/</span>}
              {last ? (
                <span aria-current="page" className={dark ? "text-white" : "text-navy-900"}>{it.name}</span>
              ) : (
                <Link href={it.path} className={dark ? "hover:text-white" : "hover:text-navy-900"}>{it.name}</Link>
              )}
            </Fragment>
          );
        })}
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
