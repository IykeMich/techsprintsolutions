import Link from "next/link";
import { cn } from "@/components/lib/cn";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Techsprint Solutions home"
      className={cn(
        "group inline-flex items-center gap-2 text-display text-white",
        className,
      )}
    >
      {/* mark: square with diagonal cyan→amber gradient line */}
      <span
        aria-hidden="true"
        className="relative inline-flex h-7 w-7 items-center justify-center rounded-md border border-night-border-strong bg-night-card"
      >
        <span
          className="absolute inset-1 rounded-sm"
          style={{
            background:
              "linear-gradient(135deg, var(--color-amber) 0%, var(--color-cyan) 100%)",
          }}
        />
        <span className="relative text-[0.625rem] font-bold tracking-tight text-night">
          TS
        </span>
      </span>
      <span className="text-[1.1rem] font-semibold leading-none">
        Techsprint
      </span>
    </Link>
  );
}
