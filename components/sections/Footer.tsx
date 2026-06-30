import Link from "next/link";
import { nav, site } from "@/content/site";

/* Footer (spec §4 #10): nav, contact, legal. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] bg-bg-elevated/40">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Link href="#top" className="flex items-center gap-2 font-display font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-accent-contrast">
                MW
              </span>
              {site.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              {site.role}. Helping multi-brand Amazon resellers build durable,
              replenishable wholesale businesses.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="text-sm text-fg-muted transition-colors hover:text-fg">
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-fg-muted">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-fg-muted">
              Terms
            </Link>
            <a href={`mailto:${site.email}`} className="hover:text-fg-muted">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
