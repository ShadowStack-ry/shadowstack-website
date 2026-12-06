import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Pre-launch placeholder: every site route renders /coming-soon.
// The Sanity Studio (/studio) stays reachable. Delete this file to go live.
export function proxy(request: NextRequest) {
  return NextResponse.rewrite(new URL("/coming-soon", request.url));
}

export const config = {
  matcher: [
    // everything except Next internals, the studio, the placeholder itself,
    // the segment pages (/vibe-coding-*, /fi/vibe-coding-*) and their API, the
    // privacy notice (/privacy, /fi/tietosuoja, see src/lib/privacy.ts), and
    // static files (anything with an extension, e.g. favicon.ico, robots.txt, sitemap.xml)
    "/((?!_next/|studio|coming-soon|vibe-coding-|fi/vibe-coding-|privacy|fi/tietosuoja|api/lead|.*\\..*).*)",
  ],
};
