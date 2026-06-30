import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const pains = [
  "Chasing random products with no idea if they'll actually resell.",
  "Distributors that ignore your emails — or turn out to be middlemen.",
  "Brands and categories gated shut with no clear path to approval.",
  "Cash tied up in dead inventory you bought on a hunch.",
];

const promises = [
  "Products validated against real sales and pricing data before you buy.",
  "Authorized, verified distributors and a script that gets accounts opened.",
  "Ungating and brand approvals prepared the way Amazon expects them.",
  "Inventory planning that keeps winners in stock and the buy box yours.",
];

/* Problem / Promise (spec §4 #3): the pain of DIY wholesale vs. the
   guided path. Sets up the services section as the resolution. */
export function Problem() {
  return (
    <Section id="problem" labelledBy="problem-heading">
      <Reveal>
        <SectionHeading
          id="problem-heading"
          eyebrow="Why most wholesale attempts stall"
          title={
            <>
              Wholesale isn&apos;t hard because of Amazon.
              <br className="hidden sm:block" /> It&apos;s hard because of the gaps.
            </>
          }
          intro="Most sellers don't fail at wholesale because the model is broken — they fail in the gaps between research, supply, and approval. Here's the difference between going it alone and having those gaps closed."
        />
      </Reveal>

      <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2" stagger={0.15}>
        <RevealItem className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-surface/60 p-8">
          <h3 className="text-lg font-semibold text-fg-muted">
            Going it alone
          </h3>
          <ul className="mt-6 space-y-4">
            {pains.map((p) => (
              <li key={p} className="flex gap-3 text-fg-muted">
                <Icon
                  name="close"
                  className="mt-0.5 h-5 w-5 shrink-0 text-danger"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem className="rounded-[var(--radius-lg)] border border-accent/30 bg-[linear-gradient(180deg,rgba(245,166,35,0.08),transparent)] p-8 shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-semibold text-accent">The guided path</h3>
          <ul className="mt-6 space-y-4">
            {promises.map((p) => (
              <li key={p} className="flex gap-3 text-fg">
                <Icon
                  name="check"
                  className="mt-0.5 h-5 w-5 shrink-0 text-success"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
