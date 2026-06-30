import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { testimonials } from "@/content/site";

/* Proof (spec §4 #6): case studies / results / testimonials.
   Current entries are flagged placeholders (§14) — they render as
   real cards so the section is complete; swap in permissioned,
   named results when available. */
export function Proof() {
  const anyPlaceholder = testimonials.some((t) => t.placeholder);

  return (
    <Section id="proof" labelledBy="proof-heading">
      <Reveal>
        <SectionHeading
          id="proof-heading"
          eyebrow="Results"
          title="What working together actually produces"
          intro="The goal is never a single lucky flip — it's accounts opened, products ungated, and inventory that keeps reordering."
        />
      </Reveal>

      <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <RevealItem
            key={i}
            className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-surface/50 p-7"
          >
            {t.result && (
              <span className="inline-flex w-fit rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                {t.result}
              </span>
            )}
            <blockquote className="leading-relaxed text-fg">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="mt-auto text-sm">
              <span className="font-semibold text-fg">{t.name}</span>
              <span className="block text-fg-subtle">{t.role}</span>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {anyPlaceholder && (
        <p className="mt-8 text-center text-xs text-fg-subtle">
          {/* Visible reminder; remove once real testimonials land. */}
          Sample results shown for layout — replace with permissioned client
          testimonials before launch.
        </p>
      )}
    </Section>
  );
}
