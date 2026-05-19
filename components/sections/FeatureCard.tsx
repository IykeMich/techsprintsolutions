import Image from "next/image";
import type { ReactNode } from "react";
import GlowCard from "@/components/ui/GlowCard";

export default function FeatureCard({
  title,
  body,
  imageSrc,
  imageAlt,
  icon,
}: {
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  icon: ReactNode;
}) {
  return (
    <GlowCard as="article" className="flex flex-col">
      {/* image header */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--color-cyan) 18%, transparent), color-mix(in srgb, var(--color-amber) 10%, transparent))",
        }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-snap)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night-card via-night-card/40 to-transparent"
        />
        {/* icon chip */}
        <div className="absolute left-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-night-card/80 text-cyan backdrop-blur-md">
          <span className="inline-flex h-5 w-5">{icon}</span>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-card-display text-white">{title}</h3>
        <p className="text-[0.95rem] leading-relaxed text-slate-400">{body}</p>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-cyan transition-colors group-hover:text-amber">
            <span>Learn more</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </div>
    </GlowCard>
  );
}
