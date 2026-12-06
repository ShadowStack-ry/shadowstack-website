"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { languageFromPath, PRIVACY_PATHS } from "@/lib/privacy";
import {
  acceptAnalytics,
  declineAnalytics,
  isConsentBannerOpen,
  openConsentSettings,
  subscribeConsent,
} from "@/lib/analytics";

// Kept short on purpose: the purpose in one line, the details on the privacy page.
const copy = {
  en: {
    label: "Cookie consent",
    body: "We're ninjas, but we don't spy. We just want to see how people use the site, so we can make it better.",
    privacy: "Privacy",
    accept: "Accept cookies",
    decline: "Reject",
    settings: "Cookie settings",
  },
  fi: {
    label: "Evästeiden hyväksyminen",
    body: "Olemme ninjoja, mutta emme vakoile. Haluamme vain nähdä, miten sivustoa käytetään, jotta voimme parantaa sitä.",
    privacy: "Tietosuoja",
    accept: "Hyväksy evästeet",
    decline: "Hylkää",
    settings: "Evästeasetukset",
  },
};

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

  const language = languageFromPath(pathname);
  const t = copy[language];

  return (
    <section
      aria-label={t.label}
      lang={language}
      className="fixed inset-x-4 bottom-4 z-[60] border border-border bg-card p-4 shadow-2xl sm:right-auto sm:max-w-sm"
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        <span className="mr-2 inline-block size-2 bg-primary align-middle" aria-hidden />
        {t.body}{" "}
        <a
          href={PRIVACY_PATHS[language]}
          className="text-foreground underline underline-offset-4 hover:text-primary"
        >
          {t.privacy}
        </a>
      </p>
      {/* Both choices look the same on purpose: rejecting must be as easy as accepting. */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="outline" size="sm" onClick={acceptAnalytics}>
          {t.accept}
        </Button>
        <Button variant="outline" size="sm" onClick={declineAnalytics}>
          {t.decline}
        </Button>
      </div>
    </section>
  );
}

// Footer link that reopens the banner, so a choice can be changed or withdrawn.
export function ConsentSettingsButton({ className }: { className?: string }) {
  const language = languageFromPath(usePathname() ?? "/");
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={cn(
        "cursor-pointer text-left transition-colors hover:text-primary",
        className,
      )}
    >
      {copy[language].settings}
    </button>
  );
}
