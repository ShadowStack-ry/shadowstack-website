"use client";

import { useState } from "react";
import posthog from "posthog-js";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatEur, seriesTotals } from "@/lib/landing/pricing";
import { segmentPath } from "@/lib/landing/paths";
import type { BookingQuestion, SegmentPage } from "@/sanity/lib/queries";
import { PRIVACY_PATHS } from "@/lib/privacy";

// Short notice at the point of collection; the full one is the privacy page.
const PRIVACY_NOTE = {
  en: {
    text: "We use your details to answer your request and keep them in our customer records.",
    link: "Privacy notice",
  },
  fi: {
    text: "Käytämme tietojasi pyyntöösi vastaamiseen ja säilytämme ne asiakasrekisterissämme.",
    link: "Tietosuojaseloste",
  },
} as const;

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-2 h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-primary";
const labelClass = "text-sm text-muted-foreground";

export function LandingBooking({ page }: { page: SegmentPage }) {
  const { booking: form, pricing, contactEmail } = page;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const details: Record<string, string> = {};
    const core: Record<string, string> = {};
    for (const [k, v] of fd.entries()) {
      if (typeof v !== "string") continue;
      if (k.startsWith("detail:")) details[k.slice(7)] = v;
      else core[k] = v;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...core,
          details,
          requestType: "workshop",
          // Page path without the leading slash, e.g. fi/vibe-coding-yrittajille.
          source: segmentPath(page.language, page.slug).slice(1),
          audience: page.segment,
        }),
      });
      if (!res.ok) throw new Error(`Lead API → ${res.status}`);
      posthog.capture("workshop_booking_submitted", {
        language: page.language,
        segment: page.segment,
        page_path: segmentPath(page.language, page.slug),
      });
      setStatus("sent");
    } catch (err) {
      console.error("[booking]", err);
      setStatus("error");
    }
  }

  return (
    <section id="book" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl">
            {form.title}
          </h2>
          {form.subtitle && (
            <p className="mt-6 text-base text-muted-foreground">{form.subtitle}</p>
          )}
          {form.emailPrompt && (
            <p className="mt-4 text-sm text-muted-foreground">
              {form.emailPrompt}{" "}
              <a className="text-primary" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
          )}
        </div>

        <div className="border border-border bg-card p-6 sm:p-8">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <span className="grid size-12 place-items-center bg-primary text-primary-foreground">
                <Check />
              </span>
              <h3 className="mt-6 text-2xl font-semibold uppercase tracking-tight">
                {form.successTitle}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {form.successBody}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label={form.nameLabel} name="name" required autoComplete="name" />
                <Input label={form.emailLabel} name="email" type="email" required autoComplete="email" />
                <Input label={form.organizationLabel} name="organization" required autoComplete="organization" />
                <Input label={form.roleLabel} name="role" autoComplete="organization-title" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                  <Select
                    label={form.packageLabel}
                    name={`detail:${form.packageLabel}`}
                    options={[
                      `${pricing.singleLabel} · ${formatEur(pricing.singlePrice, page.language)}`,
                      `${pricing.seriesLabel} · ${formatEur(seriesTotals(pricing).total, page.language)}`,
                    ]}
                  />
                  {(form.fields ?? []).map((f) => (
                    <DetailField key={f._key} field={f} />
                  ))}
              </div>

              <label className="block">
                <span className={labelClass}>
                  {form.buildPrompt}
                </span>
                <textarea
                  name="message"
                  rows={3}
                  className="mt-2 w-full border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </label>

              {/* honeypot */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              {status === "error" && (
                <p className="text-sm text-destructive">
                  {form.errorMessage} {form.errorPrompt}{" "}
                  <a className="underline" href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                  .
                </p>
              )}

              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" && <Loader2 className="animate-spin" />}
                {form.submitLabel}
              </Button>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {PRIVACY_NOTE[page.language].text}{" "}
                <a
                  href={PRIVACY_PATHS[page.language]}
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {PRIVACY_NOTE[page.language].link}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function DetailField({ field }: { field: BookingQuestion }) {
  const name = `detail:${field.label}`;
  if (field._type === "selectQuestion")
    return <Select label={field.label} name={name} options={field.options ?? []} />;
  if (field._type === "numberQuestion")
    return <Input label={field.label} name={name} type="number" min={1} max={500} />;
  return (
    <div className="sm:col-span-2">
      <Input label={field.label} name={name} placeholder={field.placeholder} />
    </div>
  );
}

function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {props.required && <span className="text-primary"> *</span>}
      </span>
      <input {...props} className={inputClass} />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <span className="relative block">
        <select name={name} className={cn(inputClass, "appearance-none pr-11")}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 mt-1 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </span>
    </label>
  );
}
