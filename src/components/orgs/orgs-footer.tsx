import Link from "next/link";
import { site } from "@/lib/site";
import { orgs } from "@/lib/orgs";

export function OrgsFooter() {
  return (
    <footer className="border-t border-border bg-card/40 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em]">
              <span className="inline-block size-3 bg-primary" aria-hidden />
              {site.name}
            </div>
            <p className="mt-5 text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-3xl">
              Teach your people to build.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Hands-on vibe coding workshops with Lovable, run by Joensuu&apos;s
              community of AI-native builders.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 text-sm">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Contact
              </div>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href={`mailto:${orgs.contactEmail}`} className="transition-colors hover:text-primary">
                    {orgs.contactEmail}
                  </a>
                </li>
                <li className="text-muted-foreground">{site.location}</li>
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                More
              </div>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/" className="transition-colors hover:text-primary">
                    Community
                  </Link>
                </li>
                {site.socials
                  .filter((s) => s.label === "LinkedIn" || s.label === "Luma")
                  .map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. Built in Joensuu.
          </span>
          <span>Prices exclude VAT. Lovable is a trademark of its owner.</span>
        </div>
      </div>
    </footer>
  );
}
