"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { availability, formatEur, orgs, seriesTotal } from "@/lib/orgs";

type RequestType = "workshop" | "call";
type Status = "idle" | "sending" | "sent" | "error";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

function longDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function Booking() {
  const slotsByDate = useMemo(
    () => new Map(availability.map((s) => [s.date, s])),
    [],
  );
  const months = useMemo(() => {
    const keys = Array.from(
      new Set(availability.map((s) => s.date.slice(0, 7))),
    ).sort();
    return keys.map((k) => {
      const [y, m] = k.split("-").map(Number);
      return { y, m: m - 1 };
    });
  }, []);

  const [monthIdx, setMonthIdx] = useState(0);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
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

  const { y, m } = months[monthIdx] ?? { y: 2027, m: 0 };
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7; // Monday first
  const monthLabel = new Date(y, m, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
  const slot = date ? slotsByDate.get(date) : undefined;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      ...Object.fromEntries(fd.entries()),
      requestType: type,
      slot: type === "workshop" && date && time ? `${date} ${time}` : "",
    };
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
      id="availability"
      className="border-t border-border/60 bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">
          Availability
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
          Pick a date for your workshop
        </h2>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Workshops run on weekdays from 15:00, Helsinki time. Pick an open
          slot and tell us about your group — we confirm within two working
          days. Not ready to pick a date? Book a short call instead.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* calendar */}
          <div className="border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                disabled={monthIdx === 0}
                onClick={() => setMonthIdx((i) => i - 1)}
                className="grid size-9 place-items-center border border-border transition-colors hover:bg-accent disabled:opacity-30"
              >
                <ArrowLeft className="size-4" />
              </button>
              <span className="text-sm font-semibold uppercase tracking-widest">
                {monthLabel}
              </span>
              <button
                type="button"
                aria-label="Next month"
                disabled={monthIdx >= months.length - 1}
                onClick={() => setMonthIdx((i) => i + 1)}
                className="grid size-9 place-items-center border border-border transition-colors hover:bg-accent disabled:opacity-30"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
              {WEEKDAYS.map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {Array.from({ length: offset }).map((_, i) => (
                <div key={`e${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const d = iso(y, m, i + 1);
                const s = slotsByDate.get(d);
                const open =
                  s && s.times.some((t) => !s.booked?.includes(t));
                const selected = d === date;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={!open}
                    onClick={() => {
                      setDate(d);
                      setTime(null);
                      setType("workshop");
                    }}
                    className={cn(
                      "aspect-square text-sm transition-colors",
                      open
                        ? "border border-primary/50 text-foreground hover:bg-primary/20"
                        : "text-muted-foreground/40",
                      selected &&
                        "border-primary bg-primary text-primary-foreground hover:bg-primary",
                    )}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-24 border-t border-border pt-5">
              {slot ? (
                <>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    {longDate(slot.date)}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {slot.times.map((t) => {
                      const taken = slot.booked?.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          disabled={taken}
                          onClick={() => setTime(t)}
                          className={cn(
                            "border px-4 py-2 text-sm transition-colors",
                            taken
                              ? "border-border text-muted-foreground/50 line-through"
                              : "border-border hover:border-primary",
                            time === t &&
                              "border-primary bg-primary text-primary-foreground",
                          )}
                        >
                          {t}–{addMinutes(t, 90)}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Days with a green outline have open slots.
                </p>
              )}
            </div>
          </div>

          {/* form */}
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
                  Questions in the meantime? Write to{" "}
                  <a className="text-primary" href={`mailto:${orgs.contactEmail}`}>
                    {orgs.contactEmail}
                  </a>
                  .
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

                {type === "workshop" ? (
                  <div className="border border-dashed border-border px-4 py-3 text-sm">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">
                      Selected slot
                    </span>
                    <div className={cn("mt-1", date && time ? "text-primary" : "text-muted-foreground")}>
                      {date && time
                        ? `${longDate(date)}, ${time}–${addMinutes(time, 90)}`
                        : date
                          ? "Now pick a time"
                          : "Pick a date in the calendar"}
                    </div>
                  </div>
                ) : (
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

                <Button
                  type="submit"
                  className="w-full"
                  disabled={status === "sending" || (type === "workshop" && !(date && time))}
                >
                  {status === "sending" && <Loader2 className="animate-spin" />}
                  {type === "workshop" ? "Request this slot" : "Request a call"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function addMinutes(t: string, mins: number) {
  const [h, m] = t.split(":").map(Number);
  const total = h * 60 + m + mins;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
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
