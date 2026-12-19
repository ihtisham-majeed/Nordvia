"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";

const POPUP_DELAY_MS = 8_000;
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const SNOOZE_KEY = "nordvia-inquiry-dismissed-at";
const SESSION_KEY = "nordvia-inquiry-seen";
const SUBMITTED_KEY = "nordvia-inquiry-submitted";
const CONSENT_KEY = "nordvia-cookie-consent";
const products = [
  ["hoodies", "Hoodies & Sweatshirts"],
  ["tracksuits", "Tracksuits & Sportswear"],
  ["jackets", "Jackets & Outerwear"],
  ["coats", "Coats"],
  ["joggers", "Joggers"],
  ["leather-jackets", "Leather Jackets"],
  ["other", "Other"],
] as const;

type Values = { fullName: string; email: string; phone: string; company: string; product: string; quantity: string; message: string };
const empty: Values = { fullName: "", email: "", phone: "", company: "", product: "", quantity: "", message: "" };

export default function InquiryPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [consentReady, setConsentReady] = useState(false);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const eligibleRoute = pathname !== "/request-a-quote" && !/^\/(privacy-policy|cookie-policy|terms)(\/|$)/.test(pathname);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const saved = localStorage.getItem(CONSENT_KEY);
        const preferences = saved ? JSON.parse(saved) as Record<string, unknown> : null;
        setConsentReady(Boolean(preferences && typeof preferences.analytics === "boolean" && typeof preferences.marketing === "boolean"));
      } catch { setConsentReady(false); }
    };
    checkConsent();
    window.addEventListener("nordvia:consent-choice", checkConsent);
    return () => window.removeEventListener("nordvia:consent-choice", checkConsent);
  }, []);

  useEffect(() => {
    if (!eligibleRoute || !consentReady) return;
    try {
      if (localStorage.getItem(SUBMITTED_KEY) || sessionStorage.getItem(SESSION_KEY)) return;
      const dismissedAt = Number(localStorage.getItem(SNOOZE_KEY) || 0);
      if (dismissedAt && Date.now() - dismissedAt < SNOOZE_MS) return;
    } catch { return; }

    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* session guard is best effort */ }
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    };
    const timeout = window.setTimeout(fire, POPUP_DELAY_MS);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.4) fire();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timeout); window.removeEventListener("scroll", onScroll); };
  }, [eligibleRoute, consentReady]);

  const close = useCallback((reason = "close") => {
    if (!open) return;
    setOpen(false);
    try { localStorage.setItem(SNOOZE_KEY, String(Date.now())); } catch { /* best effort */ }
    window.gtag?.("event", "inquiry_popup_close", { reason });
    window.setTimeout(() => returnFocusRef.current?.focus(), 0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = dialogRef.current?.querySelector<HTMLElement>("button, input, select, textarea, [tabindex]:not([tabindex='-1'])");
    first?.focus();
    window.gtag?.("event", "inquiry_popup_open");
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close("escape"); }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"));
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [open, close]);

  function validate() {
    const next: typeof errors = {};
    if (!values.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid work email.";
    if (!values.phone.trim()) next.phone = "Enter your WhatsApp or phone number.";
    if (!values.company.trim()) next.company = "Enter your company or brand name.";
    if (!values.product) next.product = "Choose a product interest.";
    if (!/^\d+$/.test(values.quantity) || Number(values.quantity) < 25) next.quantity = "Enter a quantity of at least 25 pieces.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setStatus("Sending your inquiry…");
    const body = {
      fullName: values.fullName.trim(), email: values.email.trim(), phone: values.phone.trim(),
      company: values.company.trim(), country: "Not provided", product: values.product,
      quantity: values.quantity, message: values.message.trim() || "Not provided", website: String(new FormData(event.currentTarget).get("website") || ""), phoneRequired: true,
    };
    try {
      const response = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your inquiry.");
      setSubmitted(true);
      setStatus("Thanks, we reply within 1 working day.");
      try { localStorage.setItem(SUBMITTED_KEY, new Date().toISOString()); localStorage.setItem(SNOOZE_KEY, String(Date.now())); } catch { /* best effort */ }
      window.gtag?.("event", "inquiry_submit");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Unable to send your inquiry. Please try again."); }
  }

  const field = (key: keyof Values, label: string, type = "text") => (
    <label className="block text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-400">
      {label}<input type={type} value={values[key]} onChange={(event) => setValues({ ...values, [key]: event.target.value })} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} className="mt-1 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm normal-case tracking-normal text-white outline-none focus:border-white" />
      {errors[key] && <span id={`${key}-error`} className="mt-1 block text-[11px] normal-case tracking-normal text-red-300">{errors[key]}</span>}
    </label>
  );

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[10001] flex items-end justify-center bg-black/70 sm:items-center sm:px-5 sm:py-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close("backdrop"); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="inquiry-title" tabIndex={-1} className="max-h-[70dvh] w-full overflow-y-auto border-t border-white/10 bg-[#090909] p-5 text-white shadow-2xl sm:max-h-[90vh] sm:max-w-2xl sm:border sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div><p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55">NORDVIA EXPORTS / INQUIRY</p><h2 id="inquiry-title" className="text-xl font-semibold uppercase tracking-[-0.04em]">Tell us about your project.</h2></div>
          <button type="button" aria-label="Close inquiry form" onClick={() => close("button")} className="border border-white/20 px-3 py-2 text-xs uppercase tracking-widest">Close</button>
        </div>
        {submitted ? <p role="status" className="border border-white/10 p-6 text-sm">Thanks, we reply within 1 working day.</p> : (
          <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            {field("fullName", "Full name")}{field("email", "Work email", "email")}{field("phone", "WhatsApp / phone", "tel")}{field("company", "Company or brand name")}
            <label className="block text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-400">Product interest<select value={values.product} onChange={(event) => setValues({ ...values, product: event.target.value })} aria-invalid={Boolean(errors.product)} className="mt-1 w-full border-b border-white/20 bg-[#090909] px-1 py-2.5 text-sm normal-case tracking-normal text-white"><option value="">Select a product</option>{products.map(([value, label], index) => <option value={value} key={`${value}-${index}`}>{label}</option>)}</select>{errors.product && <span className="mt-1 block text-[11px] normal-case tracking-normal text-red-300">{errors.product}</span>}</label>
            <label className="block text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-400">Estimated quantity<input type="number" min={25} value={values.quantity} onChange={(event) => setValues({ ...values, quantity: event.target.value })} aria-invalid={Boolean(errors.quantity)} aria-describedby="quantity-hint" className="mt-1 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm normal-case tracking-normal text-white"/><span id="quantity-hint" className="mt-1 block text-[10px] normal-case tracking-normal text-neutral-500">MOQ from 25 pieces</span>{errors.quantity && <span className="mt-1 block text-[11px] normal-case tracking-normal text-red-300">{errors.quantity}</span>}</label>
            <label className="block text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-400 sm:col-span-2">Message (optional)<textarea rows={2} value={values.message} onChange={(event) => setValues({ ...values, message: event.target.value })} className="mt-1 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm normal-case tracking-normal text-white" /></label>
            <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">Website<input tabIndex={-1} autoComplete="off" name="website" /></label>
            <button type="submit" className="bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.17em] text-black sm:col-span-2">Send inquiry</button>
            {status && <p role="status" className="text-xs text-white/75 sm:col-span-2">{status}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

declare global { interface Window { gtag?: (...args: unknown[]) => void; } }
