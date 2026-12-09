import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { absUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absUrl("/products"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...products.map((p) => ({
      url: absUrl(`/products/${p.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.detail ? 0.8 : 0.6,
    })),
  ];
}
