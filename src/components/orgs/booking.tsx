"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatEur, orgs, seriesTotal } from "@/lib/orgs";

type RequestType = "workshop" | "call";
type Status = "idle" | "sending" | "sent" | "error";

export function Booking() {
  const [type, setType] = useState<RequestType>("workshop");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // "Book a call" links point at #book-call
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#book-call") setType("call");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(fd.entries()), requestType: type };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/4-orgs/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    <section
      id="book"
      className="border-t border-border/60 bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">
            Book
          </p>
          <h2 className="mt-4 text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            Bring the workshop to your people
          </h2>
          <p className="mt-6 text-sm text-muted-foreground sm:text-base">
            Tell us about your group and when suits you. Workshops run on
            weekdays from 15:00, Helsinki time. We reply within two working
            days. Not sure yet? Book a short call instead.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Or write to{" "}
            <a className="text-primary" href={`mailto:${orgs.contactEmail}`}>
              {orgs.contactEmail}
            </a>
          </p>
        </div>

        <div id="book-call" className="scroll-mt-24 border border-border bg-card p-6 sm:p-8">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <span className="grid size-12 place-items-center bg-primary text-primary-foreground">
                <Check />
              </span>
              <h3 className="mt-6 text-2xl font-semibold uppercase tracking-tight">
                Request received
              </h3>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                Thanks — we&apos;ll get back to you within two working days.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid grid-cols-2 border border-border p-1 text-xs uppercase tracking-widest">
                {(
                  [
                    ["workshop", "Book a workshop"],
                    ["call", "Book a call"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setType(key)}
                    className={cn(
                      "py-2 transition-colors",
                      type === key
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {type === "call" && (
                <p className="text-sm text-muted-foreground">
                  A 20-minute video call to talk about your group, goals and
                  dates. We&apos;ll send times that work.
                </p>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" required autoComplete="name" />
                <Field label="Work email" name="email" type="email" required autoComplete="email" />
                <Field label="Organization" name="organization" required autoComplete="organization" />
                <Field label="Your role" name="role" autoComplete="organization-title" />
              </div>

              {type === "workshop" && (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Select
                      label="Audience"
                      name="audience"
                      options={[
                        "Entrepreneurs",
                        "Startup founders",
                        "Researchers / students",
                        "Office staff",
                        "Mixed group",
                      ]}
                    />
                    <Select
                      label="Package"
                      name="package"
                      options={[
                        `1 workshop · ${formatEur(orgs.pricing.single)}`,
                        `Series of ${orgs.pricing.seriesCount} · ${formatEur(seriesTotal)}`,
                      ]}
                    />
                    <Field label="Participants (approx.)" name="participants" type="number" min={1} max={200} />
                    <Select label="Language" name="language" options={["English", "Finnish"]} />
                  </div>
                  <Field
                    label="Preferred dates"
                    name="slot"
                    placeholder="e.g. late January, Wednesdays or Thursdays"
                  />
                </>
              )}

              <label className="block">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {type === "workshop" ? "What should your people build?" : "Anything we should know?"}
                </span>
                <textarea
                  name="message"
                  rows={3}
                  className="mt-2 w-full border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </label>

              {/* honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              {status === "error" && (
                <p className="text-sm text-destructive">
                  {error} You can also email{" "}
                  <a className="underline" href={`mailto:${orgs.contactEmail}`}>
                    {orgs.contactEmail}
                  </a>
                  .
                </p>
              )}

              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" && <Loader2 className="animate-spin" />}
                {type === "workshop" ? "Request a workshop" : "Request a call"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
        {props.required && <span className="text-primary"> *</span>}
      </span>
      <input
        {...props}
        className="mt-2 h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-primary"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <select
        name={name}
        className="mt-2 h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-primary"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
