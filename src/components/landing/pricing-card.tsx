"use client";

import { useState } from "react";
import posthog from "posthog-js";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatEur, seriesTotals } from "@/lib/landing/pricing";
import type { SegmentLanguage, SegmentPricing } from "@/sanity/lib/queries";

type Plan = "single" | "series";

export function PricingCard({
  pricing,
  language,
  segment,
  pagePath,
  footer,
}: {
  pricing: SegmentPricing;
  language: SegmentLanguage;
  /** The page's customer segment, e.g. "Researchers", sent with analytics events. */
  segment: string;
  /** The page's path, e.g. /vibe-coding-for-students, sent with analytics events. */
  pagePath: string;
  /** Shown under the checklist (the hosts). */
  footer?: React.ReactNode;
}) {
  const [plan, setPlan] = useState<Plan>("single");
  const series = seriesTotals(pricing);

  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border border-primary/40" />
      <div className="relative border border-border bg-card p-6 shadow-[0_0_80px_-20px] shadow-primary/30 sm:p-8">
        <div
          role="tablist"
          aria-label="Choose a package"
          className="relative grid grid-cols-2 border border-border p-1 text-sm"
        >
          {/* One green block that slides to the selected tab. */}
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none",
              plan === "series" && "translate-x-full",
            )}
          />
          {(
            [
              ["single", pricing.singleLabel],
              ["series", pricing.seriesLabel],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={plan === key}
              onClick={() => {
                if (plan !== key) {
                  posthog.capture("pricing_plan_selected", {
                    selected_plan: key,
                    language,
                    segment,
                    page_path: pagePath,
                  });
                  setPlan(key);
                }
              }}
              className={cn(
                // On the button itself: browsers reset text-transform on <button>.
                "relative flex flex-wrap items-center justify-center gap-x-2 px-2 py-2 uppercase tracking-wider transition-colors duration-300 motion-reduce:transition-none",
                plan === key
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{label}</span>
              {/* The saving shows on the tab, so it's visible before anyone picks it. */}
              {key === "series" && series.saving > 0 && (
                <span
                  className={cn(
                    "whitespace-nowrap transition-colors duration-300 motion-reduce:transition-none",
                    plan !== key && "text-primary",
                  )}
                >
                  ({pricing.seriesSavingLabel} {formatEur(series.saving, language)})
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-7 flex items-end gap-2">
          <span className="text-5xl font-semibold tracking-tight sm:text-6xl">
            {formatEur(
              plan === "single" ? pricing.singlePrice : pricing.seriesPricePerWorkshop,
              language,
            )}
          </span>
          <span className="pb-2 text-sm text-muted-foreground">
            {[pricing.priceUnit, pricing.vatNote].filter(Boolean).join(" ")}
          </span>
        </div>
        <p className="mt-2 h-5 text-sm text-muted-foreground">
          {plan === "series"
            ? `${formatEur(series.total, language)} ${pricing.seriesTotalLabel}`
            : pricing.singleNote}
        </p>

        <ul className="mt-7 space-y-3 border-t border-border pt-6">
          {(pricing.included ?? []).map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {footer && <div className="mt-6 border-t border-border pt-6">{footer}</div>}
      </div>
    </div>
  );
}
