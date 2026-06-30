import type { Metadata } from "next";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-2xl px-6 pb-24 pt-36">
        <h1 className="font-display text-3xl font-bold text-fg">Terms of Service</h1>
        <div className="mt-6 space-y-4 leading-relaxed text-fg-muted">
          <p>
            {/* TODO(waleed): replace with reviewed terms (§14). */}
            This is a placeholder. Before launch, replace it with terms covering
            the scope of services, that no specific income or approval outcomes
            are guaranteed, payment terms, and liability limitations.
          </p>
          <p>
            Consulting and guidance provided are informational and do not
            guarantee any specific Amazon approval, sales, or income outcome.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
