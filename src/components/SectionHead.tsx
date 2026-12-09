import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export const SECTION_TOTAL = 10;

export function SectionIndex({ index, label, dark = false }: { index: number; label: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-4 ${dark ? "text-white/55" : "text-steel-500"}`}>
      <span className="label tabular-nums">
        <span className={dark ? "text-white" : "text-navy-900"}>{String(index).padStart(2, "0")}</span>
        <span className="mx-1.5">/</span>
        {String(SECTION_TOTAL).padStart(2, "0")}
      </span>
      <span className={`h-px w-10 ${dark ? "bg-white/25" : "bg-steel-300"}`} />
      <span className="label">{label}</span>
    </div>
  );
}

export function SectionHead({
  index,
  label,
  title,
  intro,
  dark = false,
  aside,
}: {
  index: number;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  aside?: ReactNode;
}) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-8">
      <Reveal className="col-span-12">
        <SectionIndex index={index} label={label} dark={dark} />
      </Reveal>
      <Reveal className="col-span-12 lg:col-span-7" delay={60}>
        <h2
          className={`display text-[34px] leading-[1.04] sm:text-[44px] lg:text-[56px] ${dark ? "text-white" : "text-navy-900"}`}
        >
          {title}
        </h2>
      </Reveal>
      {(intro || aside) && (
        <Reveal className="col-span-12 flex flex-col justify-end lg:col-span-4 lg:col-start-9" delay={120}>
          {intro && (
            <p className={`text-[16px] leading-[1.65] ${dark ? "text-white/65" : "text-steel-600"}`}>{intro}</p>
          )}
          {aside}
        </Reveal>
      )}
    </div>
  );
}
