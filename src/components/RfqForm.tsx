"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import { categories, products } from "@/content/products";
import { company } from "@/content/company";
import { ArrowRight, Close, WhatsApp } from "./Icons";

export const ACCEPTED_EXT = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges", "jpg", "jpeg", "png"];
const MAX_FILES = 5;
const MAX_MB = 20;

const GRADES = [
  "Virgin PTFE",
  "Glass-filled PTFE",
  "Carbon-filled PTFE",
  "Graphite-filled PTFE",
  "Bronze-filled PTFE",
  "Stainless-steel-filled PTFE",
  "Modified PTFE",
  "Other fluoropolymer",
  "Not sure — advise me",
];
const UNITS = ["pcs", "kg", "metres", "sheets", "sets"];

type Errors = Partial<Record<string, string>>;

/**
 * rfq      — product quotation (home page, product pages)
 * drawing  — custom part made to drawing (/custom-engineering)
 * general  — general enquiry, no quotation fields (/contact)
 */
export type FormVariant = "rfq" | "drawing" | "general";

const SUBJECTS = ["Product enquiry", "Technical question", "Existing enquiry follow-up", "Supplier / partnership", "Other"];

export function RfqForm({
  tone = "light",
  defaultProduct,
  compact = false,
  variant = "rfq",
}: {
  tone?: "light" | "dark";
  defaultProduct?: string;
  compact?: boolean;
  variant?: FormVariant;
}) {
  const dark = tone === "dark";
  const isRfq = variant === "rfq";
  const isDrawing = variant === "drawing";
  const isGeneral = variant === "general";
  const defaultCat = defaultProduct ? products.find((p) => p.slug === defaultProduct)?.category ?? "" : "";
  const [cat, setCat] = useState<string>(defaultCat);
  const [files, setFiles] = useState<File[]>([]);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [enquiryId, setEnquiryId] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const productOptions = useMemo(
    () => (cat ? products.filter((p) => p.category === cat) : products),
    [cat],
  );

  const f = `field ${dark ? "field-dark" : ""}`;
  const lbl = `field-label ${dark ? "!text-white/60" : ""}`;
  const err = "mt-1.5 text-[12px] text-signal";

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    const problems: string[] = [];
    Array.from(list).forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ACCEPTED_EXT.includes(ext)) problems.push(`${file.name}: unsupported type`);
      else if (file.size > MAX_MB * 1024 * 1024) problems.push(`${file.name}: over ${MAX_MB} MB`);
      else if (next.length >= MAX_FILES) problems.push(`Maximum ${MAX_FILES} files`);
      else next.push(file);
    });
    setFiles(next);
    setErrors((e) => ({ ...e, files: problems.length ? problems.join(" · ") : undefined }));
    if (fileInput.current) fileInput.current.value = "";
  }

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const req = (k: string, msg: string) => {
      if (!String(fd.get(k) ?? "").trim()) e[k] = msg;
    };
    req("name", "Please enter your name");
    req("email", "Please enter your email");
    if (isGeneral) {
      req("requirement", "Please enter a message");
    } else {
      req("company", "Please enter your company");
      req("phone", "Please enter a phone number");
      req("country", "Please enter your country");
      req("quantity", "Please give an approximate quantity");
      if (!compact || isDrawing) req("requirement", isDrawing ? "Please describe the part" : "Please describe the requirement");
    }
    const email = String(fd.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email";
    const phone = String(fd.get("phone") ?? "").replace(/[\s\-()]/g, "");
    if (phone && !/^\+?\d{7,15}$/.test(phone)) e.phone = "Include country code, digits only";
    if (!fd.get("consent")) e.consent = "Please accept to continue";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    fd.set("formType", variant);
    if (!isGeneral) fd.set("currency", currency);
    fd.delete("files");
    files.forEach((file) => fd.append("files", file));
    setState("sending");
    try {
      const res = await fetch("/api/rfq", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok || !json.enquiryId) throw new Error(json.error ?? "Failed");
      setEnquiryId(json.enquiryId);
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    const wa = `${company.whatsapp.url}?text=${encodeURIComponent(`Hello FLUORONEX, following up on enquiry ${enquiryId}.`)}`;
    return (
      <div className={`border p-8 sm:p-10 ${dark ? "border-white/15" : "border-steel-200"}`} role="status">
        <p className={`label ${dark ? "text-white/55" : "text-steel-500"}`}>Enquiry received</p>
        <p className={`display mt-4 text-[34px] leading-none tabular-nums ${dark ? "text-white" : "text-navy-900"}`}>{enquiryId}</p>
        <p className={`mt-5 max-w-md text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-steel-600"}`}>
          Thank you. Please quote this reference in any follow-up. The FLUORONEX team will review your
          requirement and respond.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`btn ${dark ? "btn-light" : "btn-outline"}`}>
            <WhatsApp className="h-4 w-4" /> Follow up on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <p id={`${k}-err`} className={err}>{errors[k]}</p> : null);
  const inv = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-5 gap-y-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-name">Full name *</label>
        <input id="rfq-name" name="name" autoComplete="name" className={f} {...inv("name")} />
        <Err k="name" />
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-company">Company {isGeneral ? "" : "*"}</label>
        <input id="rfq-company" name="company" autoComplete="organization" className={f} {...inv("company")} />
        <Err k="company" />
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-email">Business email *</label>
        <input id="rfq-email" name="email" type="email" autoComplete="email" className={f} {...inv("email")} />
        <Err k="email" />
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-phone">Phone / WhatsApp {isGeneral ? "" : "*"}</label>
        <input id="rfq-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 …" className={f} {...inv("phone")} />
        <Err k="phone" />
      </div>
      <div className={compact && isRfq ? "col-span-2" : "col-span-2 sm:col-span-1"}>
        <label className={lbl} htmlFor="rfq-country">Country {isGeneral ? "" : "*"}</label>
        <input id="rfq-country" name="country" autoComplete="country-name" className={f} {...inv("country")} />
        <Err k="country" />
      </div>
      {isGeneral && (
        <div className="col-span-2 sm:col-span-1">
          <label className={lbl} htmlFor="rfq-subject">Subject</label>
          <select id="rfq-subject" name="subject" className={f} defaultValue={SUBJECTS[0]}>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      {isDrawing && (
        <div className="col-span-2 sm:col-span-1">
          <label className={lbl} htmlFor="rfq-part">Part name / drawing no.</label>
          <input id="rfq-part" name="partName" placeholder="e.g. Valve seat, DRG-1042 rev B" className={f} />
        </div>
      )}
      {isRfq && !compact && (
        <div className="col-span-2 sm:col-span-1">
          <label className={lbl} htmlFor="rfq-category">Product category</label>
          <select id="rfq-category" name="category" className={f} value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.short}</option>
            ))}
          </select>
        </div>
      )}
      {isRfq && (
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-product">Product</label>
        <select id="rfq-product" name="product" className={f} defaultValue={defaultProduct ?? ""}>
          <option value="">Not listed / custom part</option>
          {productOptions.map((p) => (
            <option key={p.slug} value={p.slug}>{p.name}</option>
          ))}
        </select>
      </div>
      )}
      {!isGeneral && (
      <>
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-grade">Material grade</label>
        <select id="rfq-grade" name="grade" className={f} defaultValue="">
          <option value="">Select grade</option>
          {GRADES.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-qty">Quantity *</label>
        <div className="flex">
          <input id="rfq-qty" name="quantity" inputMode="numeric" className={`${f} flex-1`} {...inv("quantity")} />
          <select name="unit" aria-label="Unit" className={`${f} -ml-px w-28`} defaultValue="pcs">
            {UNITS.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        <Err k="quantity" />
      </div>
      </>
      )}
      {isRfq && (
      <div className="col-span-2 sm:col-span-1">
        <label className={lbl} htmlFor="rfq-dims">Dimensions / size</label>
        <input id="rfq-dims" name="dimensions" placeholder="e.g. Ø50 × 1000 mm" className={f} />
      </div>
      )}
      {isDrawing && (
        <>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-temp">Operating temperature</label>
            <input id="rfq-temp" name="operatingTemp" placeholder="e.g. −20 to +180 °C" className={f} />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-pressure">Operating pressure</label>
            <input id="rfq-pressure" name="operatingPressure" placeholder="e.g. 16 bar" className={f} />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-media">Media in contact</label>
            <input id="rfq-media" name="media" placeholder="e.g. 98% H₂SO₄, steam" className={f} />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-date">Required by</label>
            <input id="rfq-date" name="requiredBy" type="date" className={f} />
          </div>
        </>
      )}
      {isRfq && !compact && (
        <>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-app">Application / media / temperature</label>
            <input id="rfq-app" name="application" className={f} />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className={lbl} htmlFor="rfq-date">Required by</label>
            <input id="rfq-date" name="requiredBy" type="date" className={f} />
          </div>
        </>
      )}

      {!isGeneral && (
      <div className="col-span-2">
        <span className={lbl}>Quotation currency *</span>
        <div className={`inline-flex border ${dark ? "border-white/20" : "border-steel-300"}`} role="radiogroup" aria-label="Quotation currency">
          {(["INR", "USD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={currency === c}
              onClick={() => setCurrency(c)}
              className={`h-11 w-24 text-[13px] font-medium tracking-wide transition-colors ${
                currency === c
                  ? dark ? "bg-white text-navy-900" : "bg-navy-900 text-white"
                  : dark ? "text-white/70 hover:text-white" : "text-steel-600 hover:text-navy-900"
              }`}
            >
              {c === "INR" ? "INR ₹" : "USD $"}
            </button>
          ))}
        </div>
      </div>
      )}

      <div className="col-span-2">
        <label className={lbl} htmlFor="rfq-req">
          {isGeneral ? "Message *" : isDrawing ? "Part description & critical features *" : `Requirement details ${compact ? "" : "*"}`}
        </label>
        <textarea
          id="rfq-req"
          name="requirement"
          rows={compact ? 3 : isGeneral ? 5 : 4}
          className={`${f} h-auto py-3 leading-relaxed`}
          placeholder={
            isGeneral
              ? "How can we help?"
              : isDrawing
                ? "Function of the part, critical dimensions and tolerances, mating material, annual volume…"
                : "Grade, tolerances, operating conditions, annual volume…"
          }
          {...inv("requirement")}
        />
        <Err k="requirement" />
      </div>

      {!isGeneral && (
      <div className="col-span-2">
        <span className={lbl}>{isDrawing ? "Drawings & 3D models (recommended)" : "Drawings & attachments"}</span>
        <div
          className={`flex flex-col items-start gap-3 border border-dashed px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${
            dark ? "border-white/25" : "border-steel-300"
          }`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addFiles(e.dataTransfer.files);
          }}
        >
          <p className={`text-[13px] leading-relaxed ${dark ? "text-white/55" : "text-steel-500"}`}>
            PDF, DWG, DXF, STEP, IGES, JPG, PNG · up to {MAX_FILES} files, {MAX_MB} MB each
          </p>
          <button type="button" onClick={() => fileInput.current?.click()} className={`btn h-10 shrink-0 px-4 text-[13px] ${dark ? "btn-light" : "btn-outline"}`}>
            Attach files
          </button>
          <input
            ref={fileInput}
            type="file"
            name="files"
            multiple
            accept={ACCEPTED_EXT.map((e) => "." + e).join(",")}
            className="sr-only"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
        {files.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {files.map((file, i) => (
              <li key={file.name + i} className={`flex items-center justify-between text-[13px] ${dark ? "text-white/80" : "text-navy-900"}`}>
                <span className="truncate">
                  {file.name} <span className="opacity-50">· {(file.size / 1024 / 1024).toFixed(1)} MB</span>
                </span>
                <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="opacity-60 hover:opacity-100">
                  <Close className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <Err k="files" />
      </div>
      )}

      <div className="col-span-2">
        <label className={`flex items-start gap-3 text-[13px] leading-relaxed ${dark ? "text-white/60" : "text-steel-600"}`}>
          <input type="checkbox" name="consent" className="mt-[3px] h-4 w-4 shrink-0 accent-[#c8102e]" {...inv("consent")} />
          I agree that FLUORONEX may use these details to respond to my enquiry.
        </label>
        <Err k="consent" />
      </div>

      <div className="col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={state === "sending"} className="btn btn-primary group min-w-[220px] disabled:opacity-60">
          {state === "sending" ? "Sending…" : isDrawing ? "Submit drawing enquiry" : isGeneral ? "Send message" : "Submit enquiry"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        {state === "error" && (
          <p className="text-[13px] text-signal" role="alert">
            Could not send. Please try again or contact us on WhatsApp.
          </p>
        )}
      </div>
    </form>
  );
}
