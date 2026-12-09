import { company, hasValue } from "@/content/company";

export const absUrl = (path = "/") => new URL(path, company.siteUrl).toString();

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    ...(hasValue(company.legalName) ? { legalName: company.legalName } : {}),
    url: absUrl("/"),
    logo: absUrl(company.logo),
    description: "Industrial PTFE products and precision fluoropolymer solutions.",
    telephone: company.phone.e164,
    ...(hasValue(company.email) ? { email: company.email } : {}),
    ...(hasValue(company.foundedYear) ? { foundingDate: company.foundedYear } : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: company.location.region,
      addressCountry: company.location.countryCode,
      ...(hasValue(company.location.streetAddress) ? { streetAddress: company.location.streetAddress } : {}),
      ...(hasValue(company.location.city) ? { addressLocality: company.location.city } : {}),
      ...(hasValue(company.location.postalCode) ? { postalCode: company.location.postalCode } : {}),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: company.phone.e164,
        contactType: "sales",
        areaServed: company.markets.map((m) => m.region),
        availableLanguage: ["English"],
      },
    ],
    sameAs: company.social.map((s) => s.href),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}
