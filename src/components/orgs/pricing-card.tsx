"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatEur, orgs, seriesSaving, seriesTotal } from "@/lib/orgs";

type Plan = "single" | "series";

export function PricingCard() {
  const [plan, setPlan] = useState<Plan>("single");
  const p = orgs.pricing;

  return (
    <div className="relative">
      {/* offset frame for depth */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-3 border border-primary/40"
      />
      <div className="relative border border-border bg-card shadow-[0_0_80px_-20px] shadow-primary/30">
        {/* top strip */}
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Vibe coding workshop
          </span>
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-primary">
            <span className="inline-block size-1.5 animate-pulse bg-primary" />
            Booking 2027
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {/* plan toggle */}
          <div
            role="tablist"
            aria-label="Choose a package"
            className="grid grid-cols-2 border border-border p-1 text-xs uppercase tracking-widest"
          >
            {(
              [
                ["single", "1 workshop"],
                ["series", `Series of ${p.seriesCount}`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={plan === key}
                onClick={() => setPlan(key)}
                className={cn(
                  "py-2 transition-colors",
                  plan === key
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-7 flex items-end gap-2">
            <span className="text-5xl font-semibold tracking-tight sm:text-6xl">
              {formatEur(plan === "single" ? p.single : p.seriesPerWorkshop)}
            </span>
            <span className="pb-2 text-xs uppercase tracking-widest text-muted-foreground">
              / workshop {p.vatNote}
            </span>
          </div>
          <p className="mt-2 h-5 text-xs text-muted-foreground">
            {plan === "series" ? (
              <>
                {formatEur(seriesTotal)} for {p.seriesCount} workshops ·{" "}
                <span className="text-primary">
                  save {formatEur(seriesSaving)}
                </span>
              </>
            ) : (
              <>One group, one session. Book a series to save.</>
            )}
          </p>

          <ul className="mt-7 space-y-3 border-t border-border pt-6">
            {orgs.included.map((item) => (
              <li key={item} className="flex gap-3 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Button asChild className="mt-8 w-full">
            <a href="#availability">Pick a date</a>
          </Button>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            At your premises. Outside Joensuu, travel by train is added.
          </p>
        </div>
      </div>
    </div>
  );
}
