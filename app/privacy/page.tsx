import type { Metadata } from "next";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-2xl px-6 pb-24 pt-36">
        <h1 className="font-display text-3xl font-bold text-fg">Privacy Policy</h1>
        <div className="mt-6 space-y-4 leading-relaxed text-fg-muted">
          <p>
            {/* TODO(waleed): replace with a reviewed privacy policy (§14).
                Required because the site runs a lead form and analytics. */}
            This is a placeholder privacy policy. Before launch, replace it with
            a policy that accurately describes what data you collect through the
            contact form, how you use it, any analytics or third-party tools, and
            how visitors can request deletion.
          </p>
          <p>
            We collect the information you submit through the contact form (name,
            email, what you sell, and budget range) solely to respond to your
            enquiry. We do not sell your data.
          </p>
          <p>
            Questions? Email{" "}
            <a href={`mailto:${site.email}`} className="text-accent hover:underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
