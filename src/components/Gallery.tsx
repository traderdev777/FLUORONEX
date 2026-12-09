"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

export function Gallery({ images }: { images: { src: StaticImageData; alt: string }[] }) {
  const [i, setI] = useState(0);
  const cur = images[i];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
        {images.map((im, k) => (
          <Image
            key={k}
            src={im.src}
            alt={im.alt}
            fill
            priority={k === 0}
            sizes="(min-width:1024px) 58vw, 100vw"
            placeholder="blur"
            className={`object-cover transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="label absolute bottom-4 left-4 bg-white/90 px-2.5 py-1.5 text-navy-900 tabular-nums">
          {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3" role="tablist" aria-label="Product images">
          {images.map((im, k) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === i}
              aria-label={`Show image ${k + 1}: ${im.alt}`}
              onClick={() => setI(k)}
              className={`relative aspect-[4/3] overflow-hidden bg-steel-100 outline-offset-2 transition-opacity ${
                k === i ? "opacity-100 ring-1 ring-navy-900" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={im.src} alt="" fill sizes="15vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{cur.alt}</p>
    </div>
  );
}
