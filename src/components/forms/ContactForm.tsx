"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { enquiryTypes, validateContact, type ContactInput, type FieldErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const serviceToEnquiry: Record<string, string> = {
  "petroleum-products": "Petroleum product supply",
  "product-sourcing-and-trading": "Petroleum product supply",
  "gas-sales": "Gas sales",
  "crude-sales-and-brokerage": "Crude sales & brokerage",
  "risk-management-and-derivatives": "Risk management & derivatives",
  "storage-shipping-and-deliveries": "Storage, shipping & deliveries",
  "marginal-field-and-asset-acquisition": "Partnership or investment",
};

const empty: ContactInput = { fullName: "", email: "", phone: "", company: "", enquiryType: "", message: "", consent: false };
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service && serviceToEnquiry[service]) setValues((v) => ({ ...v, enquiryType: serviceToEnquiry[service] }));
  }, []);

  const set = <K extends keyof ContactInput>(k: K, v: ContactInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { errors: errs } = validateContact(values);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: fd.get("website"),
          startedAt: startedAt.current,
          turnstileToken: fd.get("cf-turnstile-response"),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        setMessage(json.message ?? "Thank you. Your message has been sent.");
        setValues(empty);
      } else {
        setStatus("error");
        setErrors(json.errors ?? {});
        setMessage(json.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success")
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[520px] flex-col items-start justify-center rounded-[var(--radius-media)] bg-linen p-8 outline-none lg:p-12">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-green text-ink">
          <Check size={24} aria-hidden="true" />
        </span>
        <h2 className="t-h3 mt-8 text-ink">Message sent</h2>
        <p className="mt-3 max-w-[44ch] text-[17px] leading-[1.6] text-slate">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            startedAt.current = Date.now();
          }}
          className="mt-8 rounded-[var(--radius-button)] border border-navy px-5 py-3 text-[15px] text-navy hover:bg-navy hover:text-white"
        >
          Send another message
        </button>
      </div>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[var(--radius-media)] bg-linen p-6 sm:p-8 lg:p-10" aria-describedby="form-status">
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="fullName" required value={values.fullName} error={errors.fullName} onChange={(v) => set("fullName", v)} autoComplete="name" />
        <Field label="Email address" name="email" type="email" required value={values.email} error={errors.email} onChange={(v) => set("email", v)} autoComplete="email" />
        <Field label="Phone number" name="phone" type="tel" value={values.phone} error={errors.phone} onChange={(v) => set("phone", v)} autoComplete="tel" />
        <Field label="Company name" name="company" value={values.company} error={errors.company} onChange={(v) => set("company", v)} autoComplete="organization" />
        <div className="sm:col-span-2">
          <label htmlFor="enquiryType" className="text-[15px] text-ink">
            Enquiry type <span className="text-green-deep">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) => set("enquiryType", e.target.value)}
            aria-invalid={!!errors.enquiryType || undefined}
            aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
            className={inputClass(!!errors.enquiryType, "appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2216%22%20fill=%22none%22%20stroke=%22%2306142b%22%20stroke-width=%221.6%22%3E%3Cpath%20d=%22m4%206%204%204%204-4%22/%3E%3C/svg%3E')] bg-[length:16px] bg-[right_16px_center] bg-no-repeat pr-11")}
          >
            <option value="">Select an option</option>
            {enquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {errors.enquiryType && <FieldError id="enquiryType-error">{errors.enquiryType}</FieldError>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-[15px] text-ink">
            Message <span className="text-green-deep">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={!!errors.message || undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={inputClass(!!errors.message, "h-auto resize-y py-3")}
          />
          {errors.message && <FieldError id="message-error">{errors.message}</FieldError>}
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-[1.5] text-slate">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={!!errors.consent || undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-0.5 size-5 shrink-0 accent-[var(--color-navy)]"
            />
            <span>
              I agree to Vrosk Energies using the details I provide to respond to my enquiry, as described in the{" "}
              <Link href="/privacy-policy/" className="text-ink underline underline-offset-2">
                Privacy Policy
              </Link>
              . <span className="text-green-deep">*</span>
            </span>
          </label>
          {errors.consent && <FieldError id="consent-error">{errors.consent}</FieldError>}
        </div>
        {/* Honeypot: hidden from people, tempting to bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        {siteKey && <div className="cf-turnstile sm:col-span-2" data-sitekey={siteKey} data-theme="light" />}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-navy px-7 text-base text-white transition-colors hover:bg-brand-navy disabled:opacity-70"
        >
          {status === "loading" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        <p className="text-[13px] text-slate">
          <span className="text-green-deep">*</span> Required
        </p>
      </div>
      <div id="form-status" ref={statusRef} tabIndex={-1} role="alert" aria-live="assertive" className="mt-4 min-h-6 text-[15px] text-red-700 outline-none">
        {status === "error" && message}
      </div>
    </form>
  );
}

const inputClass = (invalid: boolean, extra = "") =>
  `mt-2 block h-12 w-full rounded-[var(--radius-button)] border bg-white px-4 text-base text-ink placeholder:text-slate/70 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-green/40 ${
    invalid ? "border-red-600" : "border-transparent focus:border-navy"
  } ${extra}`;

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 text-[14px] text-red-700">
      {children}
    </p>
  );
}

function Field(props: { label: string; name: keyof ContactInput; value: string; onChange: (v: string) => void; error?: string; type?: string; required?: boolean; autoComplete?: string }) {
  const { label, name, value, onChange, error, type = "text", required, autoComplete } = props;
  return (
    <div>
      <label htmlFor={name} className="text-[15px] text-ink">
        {label} {required && <span className="text-green-deep">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </div>
  );
}
