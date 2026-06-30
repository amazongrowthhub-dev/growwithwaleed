import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services, phases } from "@/content/services";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SITE_URL } from "@/lib/seo";
import { site } from "@/content/site";

/* SEO service pages (spec §4 routes, §12): one indexable, server-
   rendered page per service. Static-generated at build time. */

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — ${site.name}`,
      description: service.valueProp,
      url: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const phase = phases.find((p) => p.id === service.phase)!;
  const related = services
    .filter((s) => s.phase === service.phase && s.slug !== service.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: "Amazon FBA Wholesale",
    url: `${SITE_URL}/services/${service.slug}`,
    provider: { "@type": "Person", name: site.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main id="main" className="mx-auto max-w-3xl px-6 pb-24 pt-36">
        <nav aria-label="Breadcrumb" className="text-sm text-fg-subtle">
          <Link href="/#services" className="hover:text-fg">
            Services
          </Link>
          <span className="px-2">/</span>
          <span className="text-fg-muted">Phase {phase.number}</span>
        </nav>

        <div className="mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-contrast">
          <Icon name={service.icon} className="h-6 w-6" />
        </div>

        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
          {service.title}
        </h1>
        <p className="mt-4 text-xl text-accent">{service.valueProp}</p>
        <p className="mt-6 text-lg leading-relaxed text-fg-muted">
          {service.description}
        </p>

        <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border)] bg-surface/50 p-7">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Phase {phase.number} — {phase.title}
          </span>
          <p className="mt-3 text-fg-muted">{phase.blurb}</p>
        </div>

        <div className="mt-10">
          <ButtonLink href="/#contact" size="lg" icon="arrow-right">
            {site.primaryCta}
          </ButtonLink>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-xl font-semibold text-fg">
              Related in this phase
            </h2>
            <ul className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="flex items-center justify-between gap-4 py-4 text-fg-muted transition-colors hover:text-fg"
                  >
                    <span>
                      <span className="font-medium text-fg">{r.title}</span>
                      <span className="block text-sm">{r.valueProp}</span>
                    </span>
                    <Icon name="arrow-right" className="h-4 w-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
