import {
  clearPostHogStorage,
  readConsent,
  startAnalytics,
} from "@/lib/analytics";

// PostHog only starts for visitors who accepted analytics on the consent
// banner (src/components/site/consent-banner.tsx). Everyone else gets no
// PostHog cookies and no events. The banner starts it on accept.
const consent = readConsent();
if (consent === "granted") {
  startAnalytics();
} else if (consent === "denied") {
  // PostHog can write to storage once more while a page unloads after a
  // withdrawal. Clear anything left over on every page view.
  clearPostHogStorage();
}
