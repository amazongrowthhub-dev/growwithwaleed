/** Tiny classnames joiner — avoids a clsx dependency for the
    handful of conditional classes Phase 1 needs. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
