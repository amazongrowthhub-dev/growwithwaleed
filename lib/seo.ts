import type { Metadata } from "next";
import { site, faqs } from "@/content/site";
import { services } from "@/content/services";

/* Centralized SEO (spec §12). Marketing copy is server-rendered;
   crawlers never depend on the canvas. */

// TODO(waleed): set the real production domain (§14).
export const SITE_URL = "https://muhammadwaleed.com";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Amazon FBA wholesale done right: profitable product research, authorized distributors, brand approvals and ungating, and a repeatable workflow to build a durable, replenishable business.",
  keywords: [
    "Amazon FBA wholesale",
    "wholesale product research",
    "authorized distributors",
    "Amazon ungating",
    "brand approval",
    "FBA consultant",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description:
      "Build a real Amazon wholesale business — not one-off flips. Research, supply, approvals, and scale.",
    url: SITE_URL,
    // TODO(waleed): replace with the pre-rendered hero image (§12 uses the 2D fallback render).
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "Build a real Amazon wholesale business — not one-off flips.",
  },
  alternates: { canonical: "/" },
};

/** JSON-LD: ProfessionalService + Person + FAQPage + Service list (spec §12). */
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${site.name} — ${site.role}`,
        description:
          "Amazon FBA wholesale consulting: product and brand research, authorized supply, approvals and ungating, and scaling.",
        url: SITE_URL,
        email: site.email,
        areaServed: "Worldwide",
        provider: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: site.name,
        jobTitle: site.role,
        email: site.email,
        url: SITE_URL,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      ...services.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.valueProp,
        serviceType: "Amazon FBA Wholesale",
        url: `${SITE_URL}/services/${s.slug}`,
        provider: { "@id": `${SITE_URL}/#person` },
      })),
    ],
  };
}
