import { NextResponse } from "next/server";

/**
 * STUB endpoint. Validates submissions from the three enquiry forms and returns
 * an enquiry ID in the form FNX-YYYYMMDD-XXXX (date in IST).
 *
 *   formType = "rfq"      product quotation (home, product pages)
 *   formType = "drawing"  custom part to drawing (/custom-engineering)
 *   formType = "general"  general enquiry (/contact)
 *
 * TODO (Phase 4+): persist to Postgres (no DB yet — IDs are NOT stored and are
 * not guaranteed unique), store files in cloud storage, send acknowledgement
 * email + sales notification, admin dashboard.
 * TODO: files are currently read for validation only and discarded.
 */
export const runtime = "nodejs";

const ACCEPTED = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges", "jpg", "jpeg", "png"];
const MAX_BYTES = 20 * 1024 * 1024;
const MAX_FILES = 5;

const FORM_TYPES = ["rfq", "drawing", "general"] as const;
type FormType = (typeof FORM_TYPES)[number];

const REQUIRED: Record<FormType, string[]> = {
  rfq: ["name", "company", "email", "phone", "country", "quantity"],
  drawing: ["name", "company", "email", "phone", "country", "quantity", "requirement"],
  general: ["name", "email", "requirement"],
};

function enquiryId() {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000); // date stamp in IST
  const ymd = ist.toISOString().slice(0, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `FNX-${ymd}-${suffix}`;
}

export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }
  if (String(fd.get("website") ?? "")) {
    // honeypot filled → silently accept
    return NextResponse.json({ enquiryId: enquiryId() });
  }

  const rawType = String(fd.get("formType") ?? "rfq");
  if (!(FORM_TYPES as readonly string[]).includes(rawType)) {
    return NextResponse.json({ error: "Invalid form type" }, { status: 422 });
  }
  const formType = rawType as FormType;

  const missing = REQUIRED[formType].filter((k) => !String(fd.get(k) ?? "").trim());
  if (missing.length) return NextResponse.json({ error: `Missing: ${missing.join(", ")}` }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email")))) {
    return NextResponse.json({ error: "Invalid email" }, { status: 422 });
  }

  let currency: string | undefined;
  if (formType !== "general") {
    currency = String(fd.get("currency") ?? "INR");
    if (!["INR", "USD"].includes(currency)) return NextResponse.json({ error: "Invalid currency" }, { status: 422 });
  }

  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (formType === "general" && files.length) {
    return NextResponse.json({ error: "Attachments are not accepted on this form" }, { status: 422 });
  }
  if (files.length > MAX_FILES) return NextResponse.json({ error: "Too many files" }, { status: 422 });
  for (const f of files) {
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ACCEPTED.includes(ext) || f.size > MAX_BYTES) {
      return NextResponse.json({ error: `File rejected: ${f.name}` }, { status: 422 });
    }
  }

  // TODO: persist enquiry + files, notify sales, send acknowledgement.
  const id = enquiryId();
  return NextResponse.json({ enquiryId: id, received: { formType, files: files.length, currency } }, { status: 201 });
}
