import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { absUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absUrl("/products"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absUrl("/custom-engineering"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absUrl("/technical-library"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absUrl("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: absUrl("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    ...products.map((p) => ({
      url: absUrl(`/products/${p.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.detail ? 0.8 : 0.6,
    })),
  ];
}
