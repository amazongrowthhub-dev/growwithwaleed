import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { phases, servicesByPhase } from "@/content/services";
import type { Service } from "@/content/schema";

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full w-full flex-col gap-3 rounded-[var(--radius-card)] border p-6 transition-colors",
        service.flagship
          ? "border-accent/30 bg-[linear-gradient(180deg,rgba(245,166,35,0.06),transparent)] hover:border-accent/60"
          : "border-[var(--border)] bg-surface/50 hover:border-[var(--border-strong)]",
      )}
    >
      <div
        className={cn(
          "grid h-11 w-11 place-items-center rounded-xl",
          service.flagship
            ? "bg-accent text-accent-contrast"
            : "bg-surface-2 text-accent",
        )}
      >
        <Icon name={service.icon} className="h-5 w-5" />
      </div>

      <h4 className="font-display text-lg font-semibold text-fg">
        {service.title}
      </h4>
      <p className="text-sm font-medium text-accent/90">{service.valueProp}</p>
      <p className="text-sm leading-relaxed text-fg-muted">
        {service.description}
      </p>

      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-fg-subtle transition-colors group-hover:text-fg">
        Learn more
        <Icon
          name="arrow-right"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

/* Services (spec §4 #4, §9): 17 services grouped into 4 journey
   phases so the page tells a story instead of dumping a list. */
export function Services() {
  return (
    <Section id="services" labelledBy="services-heading">
      <Reveal>
        <SectionHeading
          id="services-heading"
          eyebrow="What I do"
          title="A complete path from first product to a business that scales"
          intro="Seventeen services, grouped into the four phases of building an Amazon wholesale operation. The throughline is the same at every step: a durable, replenishable business — not one-off flips."
        />
      </Reveal>

      <div className="mt-16 space-y-20">
        {phases.map((phase) => (
          <div key={phase.id}>
            <Reveal className="flex flex-col gap-2 border-l-2 border-accent/50 pl-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Phase {phase.number}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-fg">
                  {phase.title}
                </h3>
              </div>
              <p className="max-w-md text-sm text-fg-muted">{phase.blurb}</p>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {servicesByPhase(phase.id).map((service) => (
                <RevealItem key={service.slug} className="flex">
                  <ServiceCard service={service} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        ))}
      </div>
    </Section>
  );
}
