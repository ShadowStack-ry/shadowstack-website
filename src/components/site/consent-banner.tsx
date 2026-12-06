"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  acceptAnalytics,
  declineAnalytics,
  isConsentBannerOpen,
  openConsentSettings,
  readConsent,
  subscribeConsent,
} from "@/lib/analytics";

// Finnish pages live under /fi, everything else is English.
function consentCopy(pathname: string) {
  const fi = pathname === "/fi" || pathname.startsWith("/fi/");
  return fi
    ? {
        lang: "fi",
        title: "Evästeet",
        body: "Haluaisimme käyttää PostHog-analytiikkaa, jotta näemme mitä sivuja luetaan ja mihin lukeminen jää. Se käyttää evästeitä ja käynnistyy vain, jos hyväksyt. Tiedot säilytetään EU:ssa, eikä niitä käytetä mainontaan.",
        change: "Voit muuttaa valintaasi milloin tahansa sivun alalaidan Evästeasetuksista.",
        accepted: "Olet hyväksynyt analytiikan.",
        declined: "Olet kieltäytynyt analytiikasta.",
        accept: "Hyväksy",
        decline: "Kieltäydy",
        settings: "Evästeasetukset",
      }
    : {
        lang: "en",
        title: "Cookies",
        body: "We'd like to use PostHog analytics to see which pages get read and where people stop. It uses cookies and only starts if you accept. The data stays in the EU and is never used for ads.",
        change: "You can change your mind any time from Cookie settings at the bottom of the page.",
        accepted: "You've accepted analytics.",
        declined: "You've declined analytics.",
        accept: "Accept",
        decline: "Decline",
        settings: "Cookie settings",
      };
}

export function ConsentBanner() {
  const pathname = usePathname() ?? "/";
  // Server render: closed. The client decides after hydration.
  const open = useSyncExternalStore(
    subscribeConsent,
    isConsentBannerOpen,
    () => false,
  );

  // The Sanity Studio is for editors, not visitors.
  if (!open || pathname.startsWith("/studio")) return null;

  const t = consentCopy(pathname);
  const current = readConsent();

  return (
    <section
      aria-labelledby="consent-title"
      lang={t.lang}
      className="fixed inset-x-4 bottom-4 z-[60] border border-border bg-card p-5 shadow-2xl sm:right-auto sm:max-w-md"
    >
      <h2
        id="consent-title"
        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
      >
        <span className="inline-block size-2.5 bg-primary" aria-hidden />
        {t.title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {t.body}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {current === "granted"
          ? t.accepted
          : current === "denied"
            ? t.declined
            : t.change}
      </p>
      {/* Both choices look the same on purpose: declining must be as easy as accepting. */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button variant="outline" size="sm" onClick={declineAnalytics}>
          {t.decline}
        </Button>
        <Button variant="outline" size="sm" onClick={acceptAnalytics}>
          {t.accept}
        </Button>
      </div>
    </section>
  );
}

// Footer link that reopens the banner, so a choice can be changed or withdrawn.
export function ConsentSettingsButton({ className }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={cn(
        "cursor-pointer text-left transition-colors hover:text-primary",
        className,
      )}
    >
      {consentCopy(pathname).settings}
    </button>
  );
}
