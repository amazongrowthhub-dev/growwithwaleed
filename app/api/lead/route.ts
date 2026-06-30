import { NextResponse } from "next/server";
import { z } from "zod";

/* Lead submission handler (spec §10).
   - Honeypot + server-side validation (Zod)
   - Basic in-memory rate limit per IP
   Phase 6 adds real delivery (email notification + CRM/sheet webhook). */

const leadSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  selling: z.string().max(500).optional().default(""),
  budget: z.string().max(60).optional().default(""),
  // Honeypot — must be empty.
  company_website: z.string().max(0).optional().default(""),
});

// Naive fixed-window limiter. Replace with a durable store (Upstash,
// Vercel KV) before production if traffic warrants it.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  // Honeypot tripped — pretend success, drop silently.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, selling, budget } = parsed.data;
  const lead = { name, email, selling, budget };

  // TODO(waleed, Phase 6): deliver the lead.
  //   - Email notification (Resend / Nodemailer)
  //   - Persist to CRM / Notion / Google Sheet via webhook
  // For now, log server-side so submissions aren't lost in dev.
  console.info("[lead]", { ...lead, ip, at: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
