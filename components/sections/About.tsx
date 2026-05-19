import Container from "@/components/layout/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import FeatureCard from "./FeatureCard";

const FEATURES = [
  {
    title: "Custom Software",
    body: "Tailored systems engineered to solve unique business challenges — type-safe, observable, built to outlast the org that requested them.",
    imageSrc:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Source code on a screen",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
        <path
          d="M7 6L3 10l4 4M13 6l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Enterprise Systems",
    body: "Scalable platforms with the reliability, governance, and integration shape that enterprise operations actually need at the seam.",
    imageSrc:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Circuit board macro detail",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
        <path
          d="M3 17V7l7-4 7 4v10M3 17h14M7 13h6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Cloud Infrastructure",
    body: "Secure, redundant, and always-available infrastructure. Multi-region by default, cost-aware by design, calm under real load.",
    imageSrc:
      "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Abstract glowing cloud infrastructure",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
        <path
          d="M6 15a4 4 0 010-8 5 5 0 019.8 1.2A3.5 3.5 0 0114 15H6z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-20 md:py-28 lg:py-32"
    >
      <Container>
        <Reveal y={20} className="mx-auto max-w-3xl text-center">
          <SectionLabel label="About" highlight="Techsprint" />
          <h2 className="text-section-display mt-5 text-white">
            Your trusted partner in{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--color-cyan-glow), var(--color-cyan) 50%, var(--color-amber))",
              }}
            >
              engineered systems
            </span>
            .
          </h2>
          <p className="mt-6 text-body-lg text-slate-400">
            Techsprint Solutions is a team of senior engineers, architects, and
            specialists building software, AI systems, and cloud infrastructure
            for organisations operating at the edges of complexity.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-3 md:gap-7">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} y={30} delay={i * 0.1} className="h-full">
              <FeatureCard {...f} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
