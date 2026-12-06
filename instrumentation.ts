import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
const missingVariable = token
  ? "NEXT_PUBLIC_POSTHOG_HOST"
  : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";

if ((!token || !host) && process.env.NODE_ENV !== "production") {
  console.warn(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}

export const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({ "service.name": "shadowstack-website" }),
  processors:
    token && host
      ? [
          new BatchLogRecordProcessor({
            exporter: new OTLPLogExporter({
              url: `${host.replace(/\/$/, "")}/i/v1/logs`,
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }),
          }),
        ]
      : [],
});

// Keep PostHog log export isolated to the purpose-written lines added by this integration.
export const posthogLogger = loggerProvider.getLogger("shadowstack-website.posthog");

export function register() {
  // The logger is imported directly from this provider so it remains reliable across OTel package versions.
}
