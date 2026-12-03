"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatEur, pricing, seriesSaving, seriesTotal } from "@/lib/landing/pricing";

type Plan = "single" | "series";

export function PricingCard({ included }: { included: string[] }) {
  const [plan, setPlan] = useState<Plan>("single");

  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border border-primary/40" />
      <div className="relative border border-border bg-card p-6 shadow-[0_0_80px_-20px] shadow-primary/30 sm:p-8">
        <div
          role="tablist"
          aria-label="Choose a package"
          className="grid grid-cols-2 border border-border p-1 text-sm uppercase tracking-wider"
        >
          {(
            [
              ["single", "1 workshop"],
              ["series", `Series of ${pricing.seriesCount}`],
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
            {formatEur(plan === "single" ? pricing.single : pricing.seriesPerWorkshop)}
          </span>
          <span className="pb-2 text-sm text-muted-foreground">
            / workshop {pricing.vatNote}
          </span>
        </div>
        <p className="mt-2 h-5 text-sm text-muted-foreground">
          {plan === "series" ? (
            <>
              {formatEur(seriesTotal)} in total ·{" "}
              <span className="text-primary">save {formatEur(seriesSaving)}</span>
            </>
          ) : (
            "Save with a series of three."
          )}
        </p>

        <ul className="mt-7 space-y-3 border-t border-border pt-6">
          {included.map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Button asChild className="mt-8 w-full">
          <a href="#book">Request a workshop</a>
        </Button>
      </div>
    </div>
  );
}
