import { Nav } from "@/components/ui/Nav";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Problem } from "@/components/sections/Problem";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { jsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      {/* Structured data (spec §12). Server-rendered, crawler-visible. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <Trust />
        <Problem />
        <Services />
        <Process />
        <Proof />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
