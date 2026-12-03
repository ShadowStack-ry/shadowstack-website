"use client";

import { useState } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { contactEmail, formatEur, pricing, seriesTotal } from "@/lib/landing/pricing";
import type { FormField, LandingPage } from "@/lib/landing/types";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-2 h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-primary";
const labelClass = "text-sm text-muted-foreground";

export function LandingBooking({ page }: { page: LandingPage }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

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
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...core,
          details,
          requestType: "workshop",
          source: page.slug,
          audience: page.audience,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong.");
      }
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <section id="book" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            {page.form.title}
          </h2>
          <p className="mt-6 text-base text-muted-foreground">{page.form.subtitle}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Or email{" "}
            <a className="text-primary" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </p>
        </div>

        <div className="border border-border bg-card p-6 sm:p-8">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <span className="grid size-12 place-items-center bg-primary text-primary-foreground">
                <Check />
              </span>
              <h3 className="mt-6 text-2xl font-semibold uppercase tracking-tight">
                Request received
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                We&apos;ll reply within two working days.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Name" name="name" required autoComplete="name" />
                <Input label="Work email" name="email" type="email" required autoComplete="email" />
                <Input label="Organization" name="organization" required autoComplete="organization" />
                <Input label="Role" name="role" autoComplete="organization-title" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                  <Select
                    label="Package"
                    name="detail:Package"
                    options={[
                      `1 workshop · ${formatEur(pricing.single)}`,
                      `Series of ${pricing.seriesCount} · ${formatEur(seriesTotal)}`,
                    ]}
                  />
                  {page.form.fields.map((f) => (
                    <DetailField key={f.label} field={f} />
                  ))}
              </div>

              <label className="block">
                <span className={labelClass}>
                  {page.form.buildPrompt}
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
                  {error} Email us at{" "}
                  <a className="underline" href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                  .
                </p>
              )}

              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" && <Loader2 className="animate-spin" />}
                Request a workshop
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function DetailField({ field }: { field: FormField }) {
  const name = `detail:${field.label}`;
  if (field.kind === "select")
    return <Select label={field.label} name={name} options={field.options} />;
  if (field.kind === "number")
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
