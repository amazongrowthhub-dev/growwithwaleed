import type { Metadata } from "next";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} — ${site.role}. Helping multi-brand Amazon resellers build durable, replenishable wholesale businesses.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-3xl px-6 pb-24 pt-36">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
          About {site.name}
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-fg-muted">
          <p>
            I&apos;m an Amazon FBA wholesale specialist. I work with multi-brand
            resellers — sellers building real businesses around genuine branded
            products, not private label and not retail arbitrage.
          </p>
          <p>
            My focus is the part most people get wrong: validating products with
            real data, securing authorized supply from legitimate distributors,
            and clearing the brand approvals and ungating that unlock the most
            profitable listings. Done in the right order, those steps turn a
            scattershot side hustle into a business with replenishable,
            compounding revenue.
          </p>
          <p>
            {/* TODO(waleed): expand with real background, credentials, results,
                marketplaces served, and a personal story (§14). */}
            This page is a placeholder for your fuller story. Add your
            background, the marketplaces you serve, credentials, and a few
            concrete wins — it&apos;s one of the highest-trust pages on the site.
          </p>
        </div>

        <div className="mt-10">
          <ButtonLink href="/#contact" size="lg" icon="arrow-right">
            {site.primaryCta}
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
