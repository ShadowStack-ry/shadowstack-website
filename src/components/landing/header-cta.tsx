"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// The header's booking button. Hidden while the hero's own button is on
// screen, so the page never shows two at once; slides in (pushing the language
// switch aside) once the hero button scrolls up under the header.
export function HeaderCta({
  label,
  shortLabel,
  heroCtaId,
}: {
  label: string;
  shortLabel: string;
  heroCtaId: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById(heroCtaId);
    if (!heroCta) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      // Count the strip behind the 64px fixed header as off screen.
      { rootMargin: "-64px 0px 0px 0px" },
    );
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, [heroCtaId]);

  return (
    <div
      inert={!visible}
      className={cn(
        "grid transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none",
        visible ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
      )}
    >
      <div className="min-w-0 overflow-hidden">
        <div className="pl-5">
          <Button asChild size="sm">
            <a href="#book">
              {/* The short label keeps logo, language switch and button on one line on phones. */}
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
