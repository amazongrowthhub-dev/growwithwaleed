import { phaseSchema, serviceSchema, type Phase, type Service } from "./schema";

/* The four-phase client journey (spec §9). The page tells a story
   instead of dumping a list of 17 services. */
export const phases: Phase[] = [
  {
    id: "find",
    number: 1,
    title: "Find the right opportunity",
    blurb:
      "Before a single dollar is committed, we pinpoint replenishable, profitable products and the brands you can actually win.",
  },
  {
    id: "supply",
    number: 2,
    title: "Secure legitimate supply",
    blurb:
      "Genuine authorized distributors and brand-direct accounts — no gray-market middlemen, no counterfeits.",
  },
  {
    id: "approve",
    number: 3,
    title: "Get approved & listed",
    blurb:
      "Navigate brand and category approvals so your products go live, compliantly.",
  },
  {
    id: "operate",
    number: 4,
    title: "Operate & scale",
    blurb:
      "Turn a handful of SKUs into a durable, growing wholesale business.",
  },
].map((p) => phaseSchema.parse(p));

const raw: Service[] = [
  // ---- Phase 1: Find the right opportunity ----
  {
    slug: "wholesale-product-research",
    title: "Wholesale Product Research",
    valueProp: "Profitable, replenishable products — validated before you buy.",
    description:
      "Identify products with steady demand and healthy margins that restock predictably. Every pick is validated against real sales and pricing data, so you commit capital to winners, not guesses.",
    icon: "search",
    phase: "find",
    flagship: true,
  },
  {
    slug: "brand-research",
    title: "Brand Research",
    valueProp: "Pursue brands you can actually win.",
    description:
      "Vet brands for FBA-friendliness, gating risk, and seller saturation. You go after lines with room to compete instead of burning weeks on brands that will never approve you.",
    icon: "tag",
    phase: "find",
    flagship: false,
  },
  {
    slug: "competition-analysis",
    title: "Competition Analysis",
    valueProp: "Read the buy-box landscape before you enter it.",
    description:
      "See how many sellers share a listing, who is winning the buy box, and whether there is room for you. Avoid races to the bottom and find listings where you can hold margin.",
    icon: "chart",
    phase: "find",
    flagship: false,
  },
  {
    slug: "profit-roi-analysis",
    title: "Profit & ROI Analysis",
    valueProp: "Know your return before you commit capital.",
    description:
      "Model landed cost, Amazon fees, and realistic sell-through to project ROI on every opportunity. Decisions are made on numbers, not optimism.",
    icon: "calculator",
    phase: "find",
    flagship: true,
  },
  {
    slug: "keepa-validation",
    title: "Keepa Validation",
    valueProp: "Confirm demand with historical data.",
    description:
      "Use Keepa price and rank history to confirm demand is stable and a listing is healthy. Sidestep seasonal traps and SKUs whose rank is quietly tanking.",
    icon: "history",
    phase: "find",
    flagship: false,
  },
  {
    slug: "moq-analysis",
    title: "MOQ Analysis",
    valueProp: "Right-size first orders so you stay liquid.",
    description:
      "Weigh supplier minimums against realistic sell-through so you don't overbuy unproven SKUs. Keep cash free for the products that are actually moving.",
    icon: "boxes",
    phase: "find",
    flagship: false,
  },

  // ---- Phase 2: Secure legitimate supply ----
  {
    slug: "authorized-distributor-research",
    title: "Authorized Distributor Research",
    valueProp: "Genuine sources, not gray-market middlemen.",
    description:
      "Locate authorized distributors and brand-direct supply lines. Working with legitimate sources protects your account and your margins.",
    icon: "handshake",
    phase: "supply",
    flagship: true,
  },
  {
    slug: "supplier-outreach",
    title: "Supplier Outreach",
    valueProp: "Outreach that actually opens accounts.",
    description:
      "Professional outreach scripts and disciplined follow-up that get wholesale accounts opened and price lists shared. Stop getting ignored by distributors.",
    icon: "mail",
    phase: "supply",
    flagship: false,
  },
  {
    slug: "supplier-verification",
    title: "Supplier Verification",
    valueProp: "Avoid scams and counterfeits.",
    description:
      "Confirm a supplier's legitimacy through registration, references, and authorization checks before money changes hands. One bad supplier can cost an account — verification is cheap insurance.",
    icon: "shield",
    phase: "supply",
    flagship: false,
  },
  {
    slug: "wholesale-account-opening",
    title: "Wholesale Account Opening Assistance",
    valueProp: "Get through applications the right way.",
    description:
      "Guidance through distributor applications, resale certificates, and the documents wholesale accounts expect. Present like an established buyer, not a beginner.",
    icon: "document",
    phase: "supply",
    flagship: false,
  },
  {
    slug: "loa-guidance",
    title: "Letter of Authorization (LOA) Guidance",
    valueProp: "Use LOAs correctly to unlock brands.",
    description:
      "Obtain and apply Letters of Authorization the right way to support brand approval and ungating. A correct LOA is often the difference between approved and rejected.",
    icon: "stamp",
    phase: "supply",
    flagship: false,
  },

  // ---- Phase 3: Get approved & listed ----
  {
    slug: "brand-approval-guidance",
    title: "Brand Approval Guidance",
    valueProp: "List compliantly, the first time.",
    description:
      "Navigate brand and category approval requirements so you can list without violations. We prepare the application the way Amazon and the brand expect to see it.",
    icon: "badge",
    phase: "approve",
    flagship: false,
  },
  {
    slug: "amazon-ungating-guidance",
    title: "Amazon Ungating Guidance",
    valueProp: "Open restricted brands and categories.",
    description:
      "Prepare invoices and applications to ungate restricted brands and categories. Unlock the high-demand listings most sellers can't touch.",
    icon: "unlock",
    phase: "approve",
    flagship: true,
  },

  // ---- Phase 4: Operate & scale ----
  {
    slug: "fba-workflow-guidance",
    title: "Amazon FBA Workflow Guidance",
    valueProp: "From PO to a live, replenishable listing.",
    description:
      "End-to-end workflow guidance from purchase order to a live FBA listing you can reorder. A repeatable process means you scale without chaos.",
    icon: "workflow",
    phase: "operate",
    flagship: false,
  },
  {
    slug: "shipment-guidance",
    title: "Shipment Guidance",
    valueProp: "Prep and ship without compliance headaches.",
    description:
      "Prep, labeling, and FBA shipment creation that avoids compliance issues and costly delays. Inventory arrives sellable, not stuck in problems.",
    icon: "truck",
    phase: "operate",
    flagship: false,
  },
  {
    slug: "inventory-planning",
    title: "Inventory Planning",
    valueProp: "Prevent stockouts and storage fees.",
    description:
      "Forecast demand and reorder timing so your best SKUs never go out of stock and your slow ones don't rack up long-term storage fees. Keep the buy box and protect margin.",
    icon: "forecast",
    phase: "operate",
    flagship: false,
  },
  {
    slug: "wholesale-business-consulting",
    title: "Wholesale Business Consulting",
    valueProp: "Build a durable business, not one-off flips.",
    description:
      "Ongoing strategy to turn a few SKUs into a growing wholesale operation. The throughline of everything here is a long-term business with compounding, replenishable revenue.",
    icon: "compass",
    phase: "operate",
    flagship: true,
  },
];

export const services: Service[] = raw.map((s) => serviceSchema.parse(s));

export const servicesByPhase = (phaseId: Phase["id"]): Service[] =>
  services.filter((s) => s.phase === phaseId);

export const getService = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);
