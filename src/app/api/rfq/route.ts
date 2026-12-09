import { NextResponse } from "next/server";

/**
 * STUB endpoint (Phase 2–3). Validates and returns an enquiry ID.
 * TODO (Phase 4+): persist to Postgres, store files in cloud storage,
 * send acknowledgement email + sales notification, admin dashboard.
 * Files are currently read for validation only and discarded.
 */
export const runtime = "nodejs";

const ACCEPTED = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges", "jpg", "jpeg", "png"];
const MAX_BYTES = 20 * 1024 * 1024;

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
  const required = ["name", "company", "email", "phone", "country", "quantity"];
  const missing = required.filter((k) => !String(fd.get(k) ?? "").trim());
  if (missing.length) return NextResponse.json({ error: `Missing: ${missing.join(", ")}` }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email")))) {
    return NextResponse.json({ error: "Invalid email" }, { status: 422 });
  }
  const currency = String(fd.get("currency") ?? "INR");
  if (!["INR", "USD"].includes(currency)) return NextResponse.json({ error: "Invalid currency" }, { status: 422 });

  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > 5) return NextResponse.json({ error: "Too many files" }, { status: 422 });
  for (const f of files) {
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ACCEPTED.includes(ext) || f.size > MAX_BYTES) {
      return NextResponse.json({ error: `File rejected: ${f.name}` }, { status: 422 });
    }
  }

  const id = enquiryId();
  return NextResponse.json({ enquiryId: id, received: { files: files.length, currency } }, { status: 201 });
}
