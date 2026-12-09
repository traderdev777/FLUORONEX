import Image from "next/image";
import Link from "next/link";
import { categoryBySlug, productImage, type Product } from "@/content/products";
import { ProductTile } from "./ProductTile";
import { ArrowRight } from "./Icons";

export function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" }: { product: Product; sizes?: string }) {
  const cat = categoryBySlug(product.category)!;
  const img = productImage(product);
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
        {img ? (
          <Image
            src={img}
          alt={product.name}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-[1.035]"
        />
        ) : (
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-[1.02]"><ProductTile product={product} /></div>
        )}
      </div>
      <div className="flex items-start justify-between gap-4 border-b border-steel-200 py-5 transition-colors group-hover:border-navy-900">
        <div>
          <p className="label text-steel-500">
            <span className="text-signal">{cat.index}</span> · {cat.short}
          </p>
          <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.01em] text-navy-900">{product.name}</h3>
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-steel-600">{product.summary}</p>
        </div>
        <ArrowRight className="mt-7 h-4 w-4 shrink-0 text-navy-900 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
