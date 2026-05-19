import Image from "next/image";
import { cn } from "@/components/lib/cn";

export default function CaseStudyCard({
  code,
  year,
  title,
  body,
  outcome,
  state,
  imageSrc,
  imageAlt,
}: {
  code: string;
  year: string;
  title: string;
  body: string;
  outcome: string;
  state: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const isLive = state.toLowerCase().includes("live") || state.toLowerCase().includes("commission");

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-night-border transition-all duration-500 ease-[var(--ease-snap)] hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_24px_60px_-20px_color-mix(in_srgb,var(--color-cyan)_40%,transparent)]">
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--color-cyan) 18%, transparent), color-mix(in srgb, var(--color-amber) 10%, transparent))",
        }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-snap)] group-hover:scale-105"
        />

        {/* dark gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--color-night) 10%, transparent) 0%, color-mix(in srgb, var(--color-night) 40%, transparent) 40%, color-mix(in srgb, var(--color-night) 95%, transparent) 100%)",
          }}
        />

        {/* top-right code badge */}
        <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-night-card/80 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cyan backdrop-blur-md">
          {code} · {year}
        </div>

        {/* live indicator if applicable */}
        {isLive && (
          <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-amber/40 bg-night-card/80 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-amber-bright backdrop-blur-md">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
            </span>
            {state}
          </div>
        )}

        {/* text content overlaid on bottom */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
          <h3 className="text-card-display text-white">{title}</h3>
          <p className="mt-3 max-w-prose text-[0.92rem] leading-relaxed text-slate-200">
            {body}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-slate-200">
              {outcome}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-2 font-mono text-[0.78rem] uppercase tracking-[0.16em]",
                isLive ? "text-amber-bright" : "text-cyan",
              )}
            >
              {state}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
