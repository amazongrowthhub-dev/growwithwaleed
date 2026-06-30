import type { IconKey } from "@/content/schema";

/* Inline stroke icons (Lucide-style). No icon-library dependency,
   so they cost nothing in the JS bundle (spec §2 ≤200KB initial JS).
   `service` icons cover the 17 services; `ui` icons cover chrome. */

type UiIcon =
  | "arrow-right"
  | "check"
  | "menu"
  | "close"
  | "chevron-down"
  | "calendar"
  | "sparkles";

const paths: Record<IconKey | UiIcon, string> = {
  // ---- service icons ----
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
  tag: "M3 11.5 11.5 3H20a1 1 0 0 1 1 1v8.5L12.5 21a2 2 0 0 1-2.8 0L3 14.3a2 2 0 0 1 0-2.8ZM16 8h.01",
  chart: "M3 3v18h18M8 17v-6M13 17V8M18 17v-3",
  calculator:
    "M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14v4M8 18h4",
  history:
    "M3 3v5h5M3.05 11a9 9 0 1 0 2.6-5.5L3 8M12 7v5l3 2",
  boxes:
    "M3 7l9-4 9 4-9 4-9-4ZM3 7v10l9 4M21 7v10l-9 4M12 11v10",
  handshake:
    "M11 17 8.7 14.7a1 1 0 0 0-1.4 0L5 17M13 17l2.3 2.3a1 1 0 0 0 1.4 0L19 17M2 12l4-4 4 3 2-2 2 2 4-3 4 4-3 3-3-2-2 2-2-2-3 2-3-3Z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  shield:
    "M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5l-8-3ZM9 12l2 2 4-4",
  document:
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M9 13h6M9 17h6",
  stamp:
    "M5 21h14M7 17h10v2H7zM9 17v-2a1 1 0 0 0-.3-.7l-1.4-1.4A3 3 0 0 1 12 8a3 3 0 0 1 4.7 4.9l-1.4 1.4a1 1 0 0 0-.3.7v2",
  badge:
    "M12 2 4 6v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-4ZM12 8v4M12 16h.01",
  unlock:
    "M7 11V8a5 5 0 0 1 9.6-2M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM12 15v2",
  workflow:
    "M4 4h6v6H4zM14 14h6v6h-6zM7 10v4a2 2 0 0 0 2 2h2M14 17h-3",
  truck:
    "M1 6h13v9H1zM14 9h4l3 3v3h-7zM5.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  forecast:
    "M3 17l5-5 4 4 8-8M21 8v5h-5",
  compass:
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM16 8l-2 6-6 2 2-6 6-2Z",
  // ---- ui icons ----
  "arrow-right": "M5 12h14M13 6l6 6-6 6",
  check: "M5 12l4 4 10-10",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  "chevron-down": "M6 9l6 6 6-6",
  calendar:
    "M8 2v4M16 2v4M3 8h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  sparkles:
    "M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z",
};

export type AnyIcon = IconKey | UiIcon;

export function Icon({
  name,
  className = "h-6 w-6",
  strokeWidth = 1.6,
}: {
  name: AnyIcon;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
