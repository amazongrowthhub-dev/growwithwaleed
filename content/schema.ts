import { z } from "zod";

/* ============================================================
   Typed content contract (spec §6 data layer, §11).
   Components consume these stable shapes; copy can change in
   the data files without touching component logic. Every data
   export below is parsed through its schema at module load, so
   a malformed edit fails fast at build time.
   ============================================================ */

/** Icon keys map to inline SVGs in components/ui/Icon.tsx. */
export const iconKey = z.enum([
  "search",
  "tag",
  "chart",
  "calculator",
  "history",
  "boxes",
  "handshake",
  "mail",
  "shield",
  "document",
  "stamp",
  "badge",
  "unlock",
  "workflow",
  "truck",
  "forecast",
  "compass",
]);
export type IconKey = z.infer<typeof iconKey>;

export const servicePhase = z.enum([
  "find",
  "supply",
  "approve",
  "operate",
]);
export type ServicePhase = z.infer<typeof servicePhase>;

export const serviceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  /** One-line value prop. */
  valueProp: z.string().min(1),
  /** 2–3 sentence explanation. */
  description: z.string().min(1),
  icon: iconKey,
  phase: servicePhase,
  /** Flagship services get visual emphasis (spec §14). */
  flagship: z.boolean().default(false),
});
export type Service = z.infer<typeof serviceSchema>;

export const phaseSchema = z.object({
  id: servicePhase,
  number: z.number().int().positive(),
  title: z.string().min(1),
  blurb: z.string().min(1),
});
export type Phase = z.infer<typeof phaseSchema>;

export const statSchema = z.object({
  /** Numeric target for the animated counter. */
  value: z.number(),
  /** Rendered prefix/suffix, e.g. "+", "M", "$". */
  prefix: z.string().default(""),
  suffix: z.string().default(""),
  label: z.string().min(1),
  /** Placeholder until Waleed confirms real numbers (spec §14). */
  placeholder: z.boolean().default(false),
});
export type Stat = z.infer<typeof statSchema>;

export const processStepSchema = z.object({
  number: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
});
export type ProcessStep = z.infer<typeof processStepSchema>;

export const testimonialSchema = z.object({
  quote: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  result: z.string().optional(),
  placeholder: z.boolean().default(false),
});
export type Testimonial = z.infer<typeof testimonialSchema>;

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type Faq = z.infer<typeof faqSchema>;

export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});
export type NavItem = z.infer<typeof navItemSchema>;
