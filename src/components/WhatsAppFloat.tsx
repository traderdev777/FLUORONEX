import { company } from "@/content/company";
import { WhatsApp } from "./Icons";

export function WhatsAppFloat() {
  const href = `${company.whatsapp.url}?text=${encodeURIComponent(company.whatsapp.prefill)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FLUORONEX on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-12 items-center gap-0 overflow-hidden bg-navy-900 text-white shadow-[0_8px_24px_-8px_rgba(5,15,31,0.45)] ring-1 ring-white/10 transition-colors hover:bg-navy-800 sm:bottom-7 sm:right-7"
    >
      <span className="flex h-12 w-12 items-center justify-center">
        <WhatsApp className="h-[20px] w-[20px] text-[#3ddc84]" />
      </span>
      <span className="max-w-0 whitespace-nowrap pr-0 text-[13px] font-medium transition-all duration-300 group-hover:max-w-[160px] group-hover:pr-5">
        WhatsApp sales
      </span>
    </a>
  );
}
