import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/content/site";

/* Process (spec §4 #5): how working together actually goes, step by
   step. A vertical timeline keyed to the five real stages. */
export function Process() {
  return (
    <Section id="process" labelledBy="process-heading">
      <Reveal>
        <SectionHeading
          id="process-heading"
          eyebrow="How we work together"
          title="From a free audit to a business that runs"
          intro="No mystery, no vague retainer. Here's the actual sequence — each step leaves you with something concrete to act on."
        />
      </Reveal>

      <ol className="mt-14 space-y-0">
        {processSteps.map((step, i) => (
          <li key={step.number} className="relative flex gap-6 pb-10 last:pb-0">
            {/* connector line */}
            {i < processSteps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[1.45rem] top-12 h-[calc(100%-2rem)] w-px bg-[var(--border)]"
              />
            )}
            <span className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/40 bg-surface font-display text-lg font-bold text-accent">
              {step.number}
            </span>
            <Reveal className="pt-1.5">
              <h3 className="font-display text-xl font-semibold text-fg">
                {step.title}
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-fg-muted">
                {step.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
