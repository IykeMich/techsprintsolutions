import Container from "@/components/layout/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import GlowCard from "@/components/ui/GlowCard";

type Step = {
  number: string;
  title: string;
  body: string;
  icon: React.ReactNode;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Discover",
    body: "Surface constraints, audit existing systems, define the brief that frames the engagement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Architect",
    body: "Reference architecture, decisions of record, system-shape proposals signed before code ships.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <path d="M3 21l9-16 9 16M7 21h10M5 17h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Build",
    body: "Engineering proper — type-safe systems, deliberate abstractions, built to survive contact with production.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <path d="M8 4l-5 8 5 8M16 4l5 8-5 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Operate",
    body: "Deploy, observe, evolve. The instrument is tuned in steady-state, not just at launch.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 5v3M12 16v3M5 12h3M16 12h3M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative w-full py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal y={20}>
            <SectionLabel label="Our" highlight="Approach" />
            <h2 className="text-section-display mt-5 text-white">
              A method built on precision.
            </h2>
            <p className="mt-5 text-body-lg text-slate-400">
              Each engagement runs through four deliberate movements. No
              guesswork, no theatrics — just the work.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 md:mt-20">
          {/* connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[58px] hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--color-cyan) 40%, transparent) 20%, color-mix(in srgb, var(--color-amber) 40%, transparent) 80%, transparent 100%)",
            }}
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.number} y={30} delay={i * 0.1} as="li" className="h-full">
                <GlowCard className="flex h-full flex-col p-6 md:p-7">
                  {/* number bubble */}
                  <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/30 bg-night-elev">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background:
                          "radial-gradient(60% 60% at 50% 0%, color-mix(in srgb, var(--color-cyan) 25%, transparent), transparent 70%)",
                      }}
                    />
                    <span
                      className="relative font-display text-[1.25rem] font-bold"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-cyan-glow), var(--color-amber))",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {s.number}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <h3 className="text-card-display text-white">{s.title}</h3>
                    <span aria-hidden="true" className="text-cyan/60">
                      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        {s.icon}
                      </svg>
                    </span>
                  </div>

                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-400">
                    {s.body}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
