import Image from "next/image";
import { cn } from "@/lib/utils";

// White ShadowStack logo (shuriken + wordmark), public/logo-white.svg.
// Source is 4145×704; set the height with className, width follows.
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo-white.svg"
      alt="ShadowStack"
      width={4145}
      height={704}
      priority={priority}
      className={cn("h-7 w-auto", className)}
    />
  );
}
