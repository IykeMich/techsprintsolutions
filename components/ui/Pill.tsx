import type { ReactNode } from "react";
import { cn } from "@/components/lib/cn";

type Variant = "cyan" | "amber" | "neutral";

const variants: Record<Variant, string> = {
  cyan:
    "border-cyan/30 bg-cyan/10 text-cyan-glow",
  amber:
    "border-amber/30 bg-amber/10 text-amber-bright",
  neutral:
    "border-night-border bg-night-card/70 text-slate-200",
};

export default function Pill({
  children,
  icon,
  variant = "cyan",
  className,
}: {
  children: ReactNode;
  icon?: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium backdrop-blur-sm",
        variants[variant],
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className="inline-flex h-3.5 w-3.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
