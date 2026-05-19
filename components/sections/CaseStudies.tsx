import Container from "@/components/layout/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import CaseStudyCard from "./CaseStudyCard";

const CASES = [
  {
    code: "ENG-04",
    year: "2024",
    title: "Telecom Operations Layer.",
    body: "Unified ops stratum across eight legacy systems with an embedded triage agent. Mean time-to-acknowledge reduced 10×.",
    outcome: "18 months",
    state: "Live",
    imageSrc:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "Abstract telecom network nodes",
  },
  {
    code: "ENG-07",
    year: "2024",
    title: "Fintech Data Substrate.",
    body: "Versioned warehouse with contract-tested pipelines and a single freshness service. Decision latency halved.",
    outcome: "11 months",
    state: "Concluded",
    imageSrc:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "Abstract financial data visualization",
  },
  {
    code: "ENG-11",
    year: "2025",
    title: "Industrial Automation Spine.",
    body: "Continuous workflow plane across field sensors, work orders, and finance. Overnight reconciliation.",
    outcome: "Ongoing",
    state: "In commission",
    imageSrc:
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "Industrial automation equipment",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="work"
      className="relative w-full py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10">
          <Reveal y={20} className="md:col-span-7">
            <SectionLabel label="Selected" highlight="Work" />
            <h2 className="text-section-display mt-5 text-white">
              Real systems. Real outcomes.
            </h2>
          </Reveal>
          <Reveal y={20} delay={0.15} className="md:col-span-5">
            <p className="text-body-lg text-slate-400">
              A sample of recent commissions, anonymized. Each is a system in
              production today — built, hardened, and operated as one motion.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-7">
          {CASES.map((c, i) => (
            <Reveal key={c.code} y={30} delay={i * 0.1}>
              <CaseStudyCard {...c} />
            </Reveal>
          ))}
        </div>

        <Reveal y={20} delay={0.4} className="mt-16 flex justify-center md:mt-20">
          <Button variant="secondary" size="lg" href="#contact">
            Request a full case study <span aria-hidden="true">→</span>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
