import { Section, Eyebrow } from "@/components/ui/Section";
import { LeadForm } from "@/components/ui/LeadForm";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";

const trustPoints = [
  "A free, no-obligation review of your situation",
  "Honest timelines — no guaranteed-riches promises",
  "Clear next steps whether or not we work together",
];

/* Final CTA / Contact (spec §4 #9, §10). Trust signals next to the
   form. Booking embed (Calendly/Cal.com) slots in here in Phase 6
   once Waleed picks a tool. */
export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Eyebrow>Get started</Eyebrow>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl"
          >
            {site.primaryCta}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">
            Tell me what you sell (or want to sell) and your budget. I&apos;ll
            come back with a clear read on your best next move in Amazon
            wholesale — no pitch, no pressure.
          </p>

          <ul className="mt-8 space-y-3">
            {trustPoints.map((p) => (
              <li key={p} className="flex items-center gap-3 text-fg">
                <Icon name="check" className="h-5 w-5 shrink-0 text-success" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-fg-subtle">
            Prefer email?{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>

        <LeadForm />
      </div>
    </Section>
  );
}
