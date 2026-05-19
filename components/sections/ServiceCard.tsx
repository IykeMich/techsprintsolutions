import Image from "next/image";
import GlowCard from "@/components/ui/GlowCard";

const Check = () => (
  <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5 shrink-0 text-cyan">
    <path
      d="M2 7l3.5 3.5L12 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ServiceCard({
  badge,
  title,
  body,
  bullets,
  imageSrc,
  imageAlt,
}: {
  badge: string;
  title: string;
  body: string;
  bullets: string[];
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <GlowCard as="article" className="flex h-full flex-col">
      <div
        className="relative aspect-[16/9] w-full overflow-hidden"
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
          className="absolute inset-0 bg-gradient-to-t from-night-card/95 via-night-card/30 to-transparent"
        />
        <div className="absolute left-5 top-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-night-card/80 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cyan backdrop-blur-md">
            {badge}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <h3 className="text-card-display text-white">{title}</h3>
        <p className="text-[0.95rem] leading-relaxed text-slate-400">{body}</p>
        <ul className="mt-2 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[0.92rem] text-slate-200">
              <span className="mt-1">
                <Check />
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </GlowCard>
  );
}
