"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// A host's bio: three lines, then a Show more button that opens the rest.
// The button only shows when the text is longer than three lines.
export function HostBio({
  bio,
  showMoreLabel,
  showLessLabel,
}: {
  bio: string;
  showMoreLabel: string;
  showLessLabel: string;
}) {
  const id = useId();
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  // Bios are usually long, so assume clipped until measured (no button pop-in).
  const [clipped, setClipped] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const observer = new ResizeObserver(() =>
      setClipped(el.scrollHeight > el.clientHeight + 1),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div className="mt-4 max-w-2xl">
      <p
        id={id}
        ref={ref}
        className={cn(
          "whitespace-pre-line text-base leading-relaxed text-muted-foreground",
          !open && "line-clamp-3",
        )}
      >
        {bio.trim()}
      </p>
      {(clipped || open) && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-5"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? showLessLabel : showMoreLabel}
        </Button>
      )}
    </div>
  );
}
