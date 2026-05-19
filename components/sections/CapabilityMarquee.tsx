const CAPABILITIES = [
  "Software Engineering",
  "AI Solutions",
  "Cloud Infrastructure",
  "Enterprise Systems",
  "Cybersecurity",
  "Data Engineering",
  "Platform Engineering",
  "Digital Transformation",
];

export default function CapabilityMarquee() {
  // duplicate the list for seamless loop
  const doubled = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <section
      aria-label="Capabilities"
      className="relative w-full overflow-hidden border-y border-night-border bg-night-soft/50"
    >
      <div className="relative flex h-14 items-center md:h-16">
        <div
          className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10 motion-safe:animate-[marquee_45s_linear_infinite]"
          style={{ minWidth: "200%" }}
        >
          {doubled.map((cap, i) => (
            <span
              key={`${cap}-${i}`}
              className="inline-flex items-center gap-10"
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]"
              />
              <span className="font-display text-[0.95rem] font-medium text-slate-200">
                {cap}
              </span>
            </span>
          ))}
        </div>

        {/* edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night-soft to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-night-soft to-transparent"
        />
      </div>
    </section>
  );
}
