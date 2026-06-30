import {
  navItemSchema,
  processStepSchema,
  statSchema,
  testimonialSchema,
  type Faq,
  type NavItem,
  type ProcessStep,
  type Stat,
  type Testimonial,
} from "./schema";

/* ============================================================
   Site-level content. Items marked `placeholder: true` are
   awaiting real data from Waleed (spec §14 open questions).
   They render with realistic sample values so the layout is
   complete — swap the values, drop the flag.
   ============================================================ */

export const site = {
  name: "Muhammad Waleed",
  role: "Amazon FBA Wholesale Specialist",
  tagline: "Build a real Amazon wholesale business — not one-off flips.",
  email: "amazongrowthhub@gmail.com",
  // TODO(waleed): confirm primary CTA wording + the offer behind it (§14).
  primaryCta: "Book a Free Wholesale Audit",
  secondaryCta: "Explore Services",
  // TODO(waleed): real booking link (Calendly / Cal.com) — falls back to form.
  bookingUrl: "",
} as const;

export const nav: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#proof" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
].map((n) => navItemSchema.parse(n));

export const stats: Stat[] = [
  { value: 7, prefix: "", suffix: "+", label: "Years in Amazon wholesale", placeholder: true },
  { value: 120, prefix: "", suffix: "+", label: "Sellers guided", placeholder: true },
  { value: 5, prefix: "", suffix: "M+", label: "Units moved", placeholder: true },
  { value: 4, prefix: "", suffix: "", label: "Marketplaces served", placeholder: true },
].map((s) => statSchema.parse(s));

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Free wholesale audit",
    description:
      "We start with a no-cost call to understand what you sell (or want to sell), your budget, and where you're stuck. You leave with clear next steps whether or not we work together.",
  },
  {
    number: 2,
    title: "Opportunity & supply plan",
    description:
      "I research products and brands that fit your budget and risk tolerance, then map the authorized distributors and accounts worth pursuing.",
  },
  {
    number: 3,
    title: "Accounts, approvals & ungating",
    description:
      "Together we open wholesale accounts, secure LOAs where needed, and clear brand or category approvals so you can list compliantly.",
  },
  {
    number: 4,
    title: "Launch & replenish",
    description:
      "We take products live through a repeatable FBA workflow, then set up inventory planning so your winners stay in stock and keep the buy box.",
  },
  {
    number: 5,
    title: "Scale the business",
    description:
      "With a working system in place, we add SKUs and suppliers deliberately — turning early wins into durable, compounding revenue.",
  },
].map((p) => processStepSchema.parse(p));

export const testimonials: Testimonial[] = [
  {
    quote:
      "Waleed found us two replenishable brands in our first month and walked us through ungating both. We stopped guessing and started reordering.",
    name: "Sample Client",
    role: "Multi-brand Amazon reseller",
    result: "2 brands ungated in month one",
    placeholder: true,
  },
  {
    quote:
      "The ROI analysis alone paid for itself — we killed three products we were about to buy and doubled down on the one that actually moved.",
    name: "Sample Client",
    role: "Wholesale FBA seller",
    result: "Avoided ~$8k in dead inventory",
    placeholder: true,
  },
  {
    quote:
      "Supplier outreach was the part I always failed at. With his scripts and follow-up we opened four authorized accounts in six weeks.",
    name: "Sample Client",
    role: "New wholesale seller",
    result: "4 authorized accounts in 6 weeks",
    placeholder: true,
  },
].map((t) => testimonialSchema.parse(t));

export const faqs: Faq[] = [
  {
    question: "What exactly is Amazon FBA wholesale?",
    answer:
      "You buy genuine, branded products from authorized distributors at wholesale prices and resell them on Amazon, with Amazon handling storage and fulfillment (FBA). It is not private label and not retail arbitrage — it is reselling established, in-demand brands you're authorized to carry.",
  },
  {
    question: "How is this different from private label or arbitrage?",
    answer:
      "Private label means creating your own brand from scratch; arbitrage means flipping clearance finds one at a time. Wholesale is replenishable: once an account and a winning SKU are in place, you reorder the same products repeatedly. That's what makes it a business rather than a series of one-off deals.",
  },
  {
    question: "How much capital do I need to start?",
    answer:
      "It varies by category and supplier minimums, which is exactly what MOQ and ROI analysis are for. We right-size your first orders to your budget so you stay liquid instead of sinking everything into unproven inventory. Bring your real number to the audit and we'll plan around it.",
  },
  {
    question: "How long until I see a return?",
    answer:
      "Honest answer: it depends on approvals, supplier response times, and how fast accounts open. Many sellers have products live within a few weeks of securing supply, but ungating and brand approval can add time. I set realistic timelines up front rather than promising overnight results.",
  },
  {
    question: "What is ungating and do I need it?",
    answer:
      "Amazon restricts (\"gates\") certain brands and categories until you prove you're an authorized seller, usually with valid wholesale invoices. Many of the most profitable listings are gated. Ungating guidance prepares the invoices and application so you can access those listings compliantly.",
  },
  {
    question: "Do you guarantee approvals or results?",
    answer:
      "No one credible can guarantee a brand approval or a specific income — and you should be wary of anyone who does. What I provide is the correct process, vetted suppliers, and properly prepared applications that give you the best realistic chance. The work is collaborative.",
  },
];
