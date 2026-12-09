/**
 * FLUORONEX — single source of company facts.
 *
 * RULE: nothing in this file may be invented. Every value marked `TODO` is a
 * placeholder that must be replaced with Dev's confirmed information before
 * launch. Components render TODO values as neutral fallbacks (or hide them),
 * never as fake facts.
 */

export const TODO = "TODO" as const;
export type Todo = typeof TODO;
export const isTodo = (v: unknown): v is Todo => v === TODO;

export const company = {
  name: "FLUORONEX",
  /** TODO: registered legal entity name (e.g. "… Private Limited"). */
  legalName: TODO as string,
  tagline: "Industrial PTFE & Fluoropolymer Solutions",

  /** Intended domain www.fluoronex.tech (not purchased yet, 2026-12-09). Until it is
   *  connected, Vercel's production URL is used so canonicals/sitemap stay valid. */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://www.fluoronex.tech"),

  phone: {
    display: "+91 901 908 8160",
    e164: "+919019088160",
    tel: "tel:+919019088160",
  },
  whatsapp: {
    display: "+91 901 908 8160",
    url: "https://wa.me/919019088160",
    /** Pre-filled message used by the floating button. */
    prefill: "Hello FLUORONEX, I would like to discuss a PTFE requirement.",
  },

  /** Sales enquiry inbox (confirmed by Dev, 2026-12-09). */
  email: "sales@fluoronex.tech",

  location: {
    region: "Karnataka",
    country: "India",
    countryCode: "IN",
    /** Registered office (confirmed by Dev, 2026-12-09). */
    streetAddress: "134/1, Albert Victor Road, 8th Cross, Chamrajpet",
    city: "Bengaluru",
    postalCode: "560018",
  },

  /** TODO: founding year. Not shown until set. */
  foundedYear: TODO as string,

  /** TODO: certifications actually held (ISO 9001 etc.). Keep EMPTY until verified certificates exist. */
  certifications: [] as string[],

  /** TODO: GSTIN / CIN for footer & invoices. */
  gstin: TODO as string,
  cin: TODO as string,

  /** TODO: business hours (IST). */
  hours: TODO as string,

  /** TODO: LinkedIn / other profiles. Empty = hidden. */
  social: [] as { label: string; href: string }[],

  /** Approved logo (Concept 1, 2026-12-09). Square PNG used for schema/social. */
  logo: "/brand/favicon-512.png",

  /**
   * TODO (confirm): does FLUORONEX actually supply PFA / FEP / ETFE / PVDF / PCTFE?
   * The brief says "only if actually offered". While unconfirmed the category is
   * shown with an "available on enquiry" label.
   */
  advancedFluoropolymersConfirmed: false,

  /** Target markets per brief. TODO: confirm wording (active exports vs. target markets). */
  markets: [
    { region: "India", role: "Headquarters", note: "Bengaluru, Karnataka" },
    { region: "Middle East", role: "Export market", note: "Export & enquiries" },
    { region: "Europe", role: "Export market", note: "Export & enquiries" },
    { region: "Africa", role: "Export market", note: "Export & enquiries" },
    { region: "South-East Asia", role: "Export market", note: "Export & enquiries" },
  ],
  currencies: ["INR", "USD"] as const,
} as const;

export const hasValue = (v: string | undefined | null) => !!v && !isTodo(v);
