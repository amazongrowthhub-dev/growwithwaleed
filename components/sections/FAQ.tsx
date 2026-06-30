import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { faqs } from "@/content/site";

/* FAQ (spec §4 #8): objection handling. Native <details>/<summary>
   is keyboard-accessible and works with JS disabled (spec §8) — no
   custom accordion JS needed. JSON-LD FAQPage is emitted in page.tsx. */
export function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-heading" className="max-w-3xl">
      <SectionHeading
        id="faq-heading"
        eyebrow="Questions, answered honestly"
        title="What sellers ask before we start"
        center
      />

      <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-2">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-fg marker:hidden">
              {faq.question}
              <Icon
                name="chevron-down"
                className="h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="pb-5 leading-relaxed text-fg-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
