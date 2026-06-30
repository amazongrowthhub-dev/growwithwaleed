"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

const fieldClass =
  "w-full rounded-xl border border-[var(--border)] bg-bg-elevated px-4 py-3 text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none";

/* Lead form (spec §10). Minimal fields — every field costs
   conversions. Honeypot + aria-live status. The API route does
   server-side validation; Phase 6 adds email/CRM delivery. */
export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="glass flex flex-col items-center gap-4 rounded-[var(--radius-lg)] p-10 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="font-display text-xl font-semibold text-fg">
          Thanks — your audit request is in.
        </h3>
        <p className="max-w-sm text-fg-muted">
          I&apos;ll review what you sent and reply within one business day with
          next steps. Check your inbox (and spam, just in case).
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="glass rounded-[var(--radius-lg)] p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot — bots fill this; humans never see it. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg">
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" className={fieldClass} placeholder="Your name" />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@email.com" />
        </div>

        <div>
          <label htmlFor="selling" className="mb-1.5 block text-sm font-medium text-fg">
            What do you sell, or want to sell?
          </label>
          <input id="selling" name="selling" className={fieldClass} placeholder="e.g. health & beauty brands, or just starting out" />
        </div>

        <div>
          <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-fg">
            Monthly inventory budget
          </label>
          <select id="budget" name="budget" className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" aria-live="assertive" className="mt-4 text-sm text-danger">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Book My Free Wholesale Audit"}
      </Button>
      <p className="mt-3 text-center text-xs text-fg-subtle">
        No spam, no obligation. You&apos;ll hear back within one business day.
      </p>
    </form>
  );
}
