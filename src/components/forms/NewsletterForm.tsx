"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { isEmail } from "@/lib/validation";

type State = { status: "idle" | "loading" | "success" | "error"; message?: string };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (new FormData(e.currentTarget).get("website") as string) || "";
    if (!isEmail(email)) {
      setState({ status: "error", message: "Please enter a valid email address." });
      return;
    }
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: honeypot }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && json.ok) {
        setState({ status: "success", message: json.message });
        setEmail("");
      } else setState({ status: "error", message: json.message ?? "We couldn’t subscribe you just now. Please try again." });
    } catch {
      setState({ status: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  const invalid = state.status === "error";
  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="text-[15px] text-white">
        Subscribe to our newsletter
      </label>
      <p className="mt-1 text-sm text-white/60">Insights from across the oil and gas industry.</p>
      <div className="mt-4 flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state.status === "error") setState({ status: "idle" });
          }}
          aria-invalid={invalid || undefined}
          aria-describedby="newsletter-status"
          className={`h-12 min-w-0 flex-1 rounded-[var(--radius-button)] border bg-white/5 px-4 text-base text-white placeholder:text-white/45 focus:border-brand-green focus:outline-none ${
            invalid ? "border-red-400" : "border-white/20"
          }`}
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={state.status === "loading"}
          className="flex h-12 shrink-0 items-center gap-2 rounded-[var(--radius-button)] bg-white px-5 text-navy transition-colors hover:bg-brand-green disabled:opacity-70"
        >
          {state.status === "loading" ? (
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          ) : state.status === "success" ? (
            <Check size={18} aria-hidden="true" />
          ) : (
            <ArrowRight size={18} aria-hidden="true" />
          )}
          <span className="sr-only sm:not-sr-only">{state.status === "loading" ? "Subscribing" : "Subscribe"}</span>
        </button>
      </div>
      <p id="newsletter-status" role="status" aria-live="polite" className={`mt-3 min-h-5 text-sm ${state.status === "success" ? "text-brand-green" : "text-red-300"}`}>
        {state.message}
      </p>
    </form>
  );
}
