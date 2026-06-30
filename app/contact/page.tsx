import type { Metadata } from "next";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a free Amazon wholesale audit with ${site.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main" className="pt-24">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
