import type { ReactNode } from "react";
import { cn } from "@/components/lib/cn";

export default function GlowCard({
  children,
  className,
  as: As = "div",
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
  interactive?: boolean;
}) {
  return (
    <As
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-night-border bg-night-card transition-all duration-500 ease-[var(--ease-snap)]",
        interactive &&
          "hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_24px_60px_-20px_color-mix(in_srgb,var(--color-cyan)_35%,transparent)]",
        className,
      )}
    >
      {/* subtle inner gradient on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-br from-cyan/0 via-transparent to-amber/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 0%, color-mix(in srgb, var(--color-cyan) 18%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </As>
  );
}
