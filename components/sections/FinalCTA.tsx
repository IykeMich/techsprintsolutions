import Container from "@/components/layout/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40"
    >
      {/* gradient bg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            "linear-gradient(135deg, var(--color-night-soft) 0%, var(--color-night) 50%, var(--color-night-card) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-40"
      />

      {/* big radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[120%] -translate-x-1/2 -translate-y-1/2 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--color-cyan) 22%, transparent) 0%, color-mix(in srgb, var(--color-amber) 12%, transparent) 40%, transparent 75%)",
        }}
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal y={20}>
            <SectionLabel label="Ready when" highlight="you are" />
          </Reveal>

          <Reveal y={30} delay={0.15} className="mt-6">
            <h2 className="text-section-display text-white">
              Engineer your{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--color-amber) 0%, var(--color-cyan-glow) 100%)",
                }}
              >
                competitive advantage
              </span>
              .
            </h2>
          </Reveal>

          <Reveal y={20} delay={0.3} className="mt-7">
            <p className="mx-auto max-w-xl text-body-lg text-slate-400">
              Tell us the system you need engineered. We respond within five
              working days with a working brief and a fit-call.
            </p>
          </Reveal>

          <Reveal
            y={20}
            delay={0.45}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              variant="primary"
              size="lg"
              href="mailto:hello@techsprint.solutions"
            >
              Start a conversation <span aria-hidden="true">→</span>
            </Button>
            <Button variant="secondary" size="lg" href="#services">
              View capabilities
            </Button>
          </Reveal>

          <Reveal y={20} delay={0.6} className="mt-10">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-meta text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                Replies within five working days
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                NDA-friendly
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                Engineered in Texas
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
