import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

/* About (spec §4 #7): short bio, credentials, link to /about. */
export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        {/* Portrait placeholder — swap for real headshot (§14). */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-surface">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_0%,rgba(245,166,35,0.18),transparent_60%)]" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-7xl font-extrabold text-fg/15">
              MW
            </span>
          </div>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-fg-subtle">
            Headshot placeholder
          </span>
        </div>

        <div>
          <Eyebrow>About</Eyebrow>
          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            I&apos;m {site.name}, and I do one thing: Amazon FBA wholesale, done
            properly.
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-fg-muted">
            <p>
              I work with multi-brand Amazon resellers — sellers building real
              LLCs around genuine branded products, not private label and not
              arbitrage. My focus is the unglamorous part most people get wrong:
              validating products with data, securing authorized supply, and
              clearing the approvals that unlock profitable listings.
            </p>
            <p>
              Everything I do is pointed at the same outcome — a durable,
              replenishable business with revenue that compounds, instead of a
              treadmill of one-off deals.
            </p>
            {/* TODO(waleed): add real credentials, years, marketplaces (§14). */}
          </div>

          <div className="mt-8">
            <ButtonLink href="/about" variant="secondary" icon="arrow-right">
              Read the full story
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
