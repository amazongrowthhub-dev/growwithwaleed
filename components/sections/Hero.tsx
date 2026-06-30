import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroCanvas } from "@/components/three/HeroCanvas";

/* Hero (spec §4 #1, §5.1). The 3D warehouse canvas (Phase 3)
   will mount behind this as a decorative, aria-hidden layer.
   For now a CSS cinematic backdrop stands in — and it remains
   the 2D fallback (spec §6) for low-end / no-WebGL visitors. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Canvas layer. The CSS backdrop is the 2D fallback (spec §6) and
          sits underneath; HeroCanvas mounts the 3D scene over it only on
          capable devices. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10" data-canvas-mount>
        {/* 2D fallback / warehouse glow (always rendered, behind canvas). */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(245,166,35,0.16),transparent_60%)]" />
        {/* 3D scene (progressive enhancement). */}
        <HeroCanvas />
        {/* Bottom + left scrims keep hero copy readable over the scene. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,13,0.92),rgba(10,10,13,0.55)_45%,transparent_75%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-[linear-gradient(to_top,rgba(10,10,13,0.95),transparent)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pt-28">
        <div className="max-w-2xl">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-fg-muted">
            <Icon name="sparkles" className="h-4 w-4 text-accent" />
            {site.role}
          </span>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-6xl md:text-7xl"
          >
            Build a real Amazon{" "}
            <span className="text-accent">wholesale business</span> — not one-off
            flips.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            I help multi-brand Amazon resellers find replenishable products,
            open authorized distributor accounts, clear brand approvals and
            ungating, and scale with a workflow that actually repeats.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" size="lg" icon="arrow-right">
              {site.primaryCta}
            </ButtonLink>
            <ButtonLink href="#services" size="lg" variant="secondary">
              {site.secondaryCta}
            </ButtonLink>
          </div>

          <p className="mt-6 text-sm text-fg-subtle">
            Authorized supply · Real ROI analysis · Long-term, replenishable
            revenue
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-fg-subtle"
      >
        <Icon name="chevron-down" className="h-6 w-6 animate-bounce" />
      </div>
    </section>
  );
}
