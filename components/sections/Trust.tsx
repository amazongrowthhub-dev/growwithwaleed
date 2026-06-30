import { stats } from "@/content/site";
import { Counter } from "@/components/ui/Counter";

/* Trust bar (spec §4 #2). Phase 2 wires animated counters; Phase 1
   renders the final values statically so the section is complete
   and accessible without JS. */
export function Trust() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-y border-[var(--border)] bg-bg-elevated/40"
    >
      <h2 id="trust-heading" className="sr-only">
        Track record
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-0 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-1 px-6 py-10 text-center"
          >
            <span className="font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </span>
            <span className="text-sm text-fg-muted">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
