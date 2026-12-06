import posthog from "posthog-js";

// Analytics consent. PostHog is not loaded at all until the visitor accepts:
// before that it sets no cookies and sends nothing. Declining keeps it off.
// The choice itself is kept in localStorage so the banner doesn't ask again.

export type ConsentChoice = "granted" | "denied";

const CONSENT_KEY = "shadowstack-analytics-consent";

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    // Storage can be blocked (strict privacy modes). Treat as "not asked yet".
    return null;
  }
}

function writeConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Nothing to do: without storage the banner simply asks again next time.
  }
}

export function startAnalytics() {
  if (posthog.__loaded) return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

  if (!token || !host) {
    if (process.env.NODE_ENV === "development") {
      const missingVariable = token
        ? "NEXT_PUBLIC_POSTHOG_HOST"
        : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.error(
        `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
      );
    }
    return;
  }

  posthog.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
}

// PostHog keeps its cookies and storage under ph_* and __ph_* names.
export function clearPostHogStorage() {
  const isPostHogKey = (name: string) =>
    name.startsWith("ph_") || name.startsWith("__ph_");

  try {
    // Cookies are set on the top-level domain by default, so expire each name
    // on the current host and on every parent domain.
    const parts = window.location.hostname.split(".");
    const domains = [""];
    for (let i = 0; i < parts.length - 1; i++) {
      domains.push(`; domain=.${parts.slice(i).join(".")}`);
    }
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!isPostHogKey(name)) continue;
      for (const domain of domains) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      }
    }
    for (const store of [window.localStorage, window.sessionStorage]) {
      for (const key of Object.keys(store)) {
        if (isPostHogKey(key)) store.removeItem(key);
      }
    }
  } catch {
    // Best effort.
  }
}

// A tiny store so the banner and the footer link stay in sync.
let settingsOpen = false;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  // Another tab may change the choice.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function isConsentBannerOpen() {
  return settingsOpen || readConsent() === null;
}

export function openConsentSettings() {
  settingsOpen = true;
  notify();
}

export function acceptAnalytics() {
  writeConsent("granted");
  settingsOpen = false;
  startAnalytics();
  notify();
}

export function declineAnalytics() {
  const wasRunning = posthog.__loaded;
  writeConsent("denied");
  settingsOpen = false;

  if (wasRunning) {
    // Withdrawing consent: stop capture, remove what PostHog stored, and
    // reload so the page runs without PostHog from here on.
    posthog.opt_out_capturing();
    clearPostHogStorage();
    window.location.reload();
    return;
  }

  // Visitors from before the banner existed may still carry PostHog cookies.
  clearPostHogStorage();
  notify();
}
