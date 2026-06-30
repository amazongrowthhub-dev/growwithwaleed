"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/lib/store";
import { Icon } from "./Icon";
import { ButtonLink } from "./Button";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useUiStore((s) => s.activeSection);
  const setActiveSection = useUiStore((s) => s.setActiveSection);

  // Condense the bar after the hero (spec §4). Phase 2 will drive
  // the active-section highlight from ScrollTrigger; this is the
  // lightweight DOM-only version.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Scroll spy → active-section highlight (spec §4), via the shared
  // store so the 3D scene (Phase 3) can read the same value.
  useEffect(() => {
    const ids = ["top", ...nav.map((n) => n.href.replace("#", ""))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-300",
          scrolled ? "mt-2 py-2" : "mt-4 py-3",
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between rounded-full px-4 transition-all duration-300",
            scrolled ? "glass py-2" : "py-1",
          )}
        >
          <Link href="#top" className="group flex items-center gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-accent-contrast">
              MW
            </span>
            <span className="hidden text-sm tracking-tight sm:block">{site.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = activeSection === item.href.replace("#", "");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm transition-colors",
                    active ? "text-accent" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <ButtonLink href="#contact" size="md">
              {site.primaryCta}
            </ButtonLink>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile full-screen overlay (spec §4) */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-30 flex flex-col bg-bg/95 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-[var(--border)] py-4 text-2xl font-medium text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
          <ButtonLink
            href="#contact"
            size="lg"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            {site.primaryCta}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
