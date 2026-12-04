import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Open to every crawler, including AI search bots (OAI-SearchBot for ChatGPT
// search, PerplexityBot, ClaudeBot, Google-Extended), so the pages can be
// cited in AI answers. Only the Studio and the API are off limits.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
