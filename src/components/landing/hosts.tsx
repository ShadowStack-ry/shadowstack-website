import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { urlFor } from "@/sanity/lib/image";
import type { SegmentPage } from "@/sanity/lib/queries";
import { HostBio } from "./host-bio";

// LinkedIn "in" mark (Simple Icons, CC0), without the rounded square.
function LinkedInLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="3 3 18 18"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  );
}

// The price card's hosts: the Hosts headline, then each host's photo and name,
// linking to the Hosts section.
export function HostsByline({ page }: { page: SegmentPage }) {
  const people = (page.hosts?.items ?? []).flatMap((h) =>
    h.person ? [h.person] : [],
  );
  if (people.length === 0) return null;
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        {page.hosts?.title}
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
        {people.map((person) => (
          <li key={person.name}>
            <a
              href="#hosts"
              className="flex items-center gap-3 text-sm transition-colors hover:text-primary"
            >
              {person.avatar?.asset && (
                <Image
                  src={urlFor(person.avatar)
                    .width(80)
                    .height(80)
                    .fit("crop")
                    .auto("format")
                    .url()}
                  width={40}
                  height={40}
                  alt=""
                  className="size-10 rounded-full object-cover"
                />
              )}
              {/* First name on one line, the rest below, to sit level with the photo. */}
              <span className="leading-tight">
                <span className="block">{person.name.split(" ")[0]}</span>
                <span className="block">{person.name.split(" ").slice(1).join(" ")}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LandingHosts({ page }: { page: SegmentPage }) {
  const hosts = page.hosts;
  const items = (hosts?.items ?? []).filter((h) => h.person);
  if (!hosts || items.length === 0) return null;

  return (
    <section id="hosts" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl">
            {hosts.title}
          </h2>
        </Reveal>
        <div className="mt-14 space-y-6">
          {items.map(({ _key, role, bio, person }) => {
            if (!person) return null;
            const avatar = person.avatar?.asset ? person.avatar : null;
            return (
              <Reveal key={_key}>
                <article className="grid gap-8 border border-border p-6 sm:grid-cols-[200px_1fr] sm:p-8">
                  {avatar && (
                    <Image
                      src={urlFor(avatar)
                        .width(400)
                        .height(400)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      width={400}
                      height={400}
                      alt={avatar.alt ?? person.name}
                      className="aspect-square w-full max-w-[200px] object-cover"
                    />
                  )}
                  <div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold uppercase tracking-tight">
                          {person.name}
                        </h3>
                        {person.linkedin && (
                          <a
                            href={person.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${person.name} on LinkedIn`}
                            className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <LinkedInLogo className="size-3" />
                          </a>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {role}
                      </p>
                    </div>
                    <HostBio
                      bio={bio}
                      showMoreLabel={hosts.showMoreLabel}
                      showLessLabel={hosts.showLessLabel}
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
