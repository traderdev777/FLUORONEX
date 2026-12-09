import { categoryBySlug, type Product } from "@/content/products";

/** Typographic stand-in for products without a dedicated render. Intentional, not a broken image. */
export function ProductTile({ product, large = false }: { product: Product; large?: boolean }) {
  const cat = categoryBySlug(product.category)!;
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-navy-900 p-5 text-white sm:p-6">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: large ? "48px 48px" : "32px 32px",
        }}
      />
      <div aria-hidden className="absolute -right-6 -bottom-10 select-none font-display text-[160px] font-semibold leading-none tracking-[-0.06em] text-white/[0.05]">
        {cat.index}
      </div>
      <p className="label relative text-white/50">
        <span className="text-signal">{cat.index}</span> · {cat.short}
      </p>
      <div className="relative">
        <span className="mb-4 block h-[3px] w-8 bg-signal" />
        <p className={`display leading-[1.02] ${large ? "text-[44px] sm:text-[56px]" : "text-[26px]"}`}>{product.name}</p>
      </div>
    </div>
  );
}
