import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/components/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const baseClasses =
  "group relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ease-[var(--ease-snap)] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "text-night shadow-[0_8px_30px_-8px_color-mix(in_srgb,var(--color-amber)_45%,transparent)] hover:shadow-[0_12px_36px_-8px_color-mix(in_srgb,var(--color-amber)_60%,transparent)] hover:-translate-y-0.5",
  secondary:
    "bg-night-card text-white border border-night-border hover:border-cyan/60 hover:bg-night-elev hover:-translate-y-0.5",
  ghost:
    "text-slate-200 hover:text-white hover:bg-night-card/60",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem] rounded-lg",
  md: "h-11 px-5 text-[0.9375rem] rounded-xl",
  lg: "h-12 px-6 text-[0.9375rem] rounded-xl",
};

export type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  external?: boolean;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  type = "button",
  onClick,
  external,
}: ButtonProps) {
  const styling = cn(baseClasses, variants[variant], sizes[size], className);

  const inner =
    variant === "primary" ? (
      <span
        className="absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          background:
            "linear-gradient(135deg, var(--color-amber) 0%, var(--color-amber-bright) 45%, var(--color-cyan-glow) 100%)",
        }}
      />
    ) : null;

  const content = (
    <>
      {inner}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          href={href}
          className={styling}
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={styling}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styling}>
      {content}
    </button>
  );
}
