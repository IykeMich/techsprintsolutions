import Container from "@/components/layout/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import ServiceCard from "./ServiceCard";

const SERVICES = [
  {
    badge: "IaaS",
    title: "Infrastructure as a Service",
    body: "Scalable virtual machines, storage, and networking — provisioned on demand, secured by default.",
    bullets: [
      "Auto-scaling compute fleets",
      "Multi-region by design",
      "Cost-aware capacity modelling",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Server rack with glowing indicators",
  },
  {
    badge: "PaaS",
    title: "Platform as a Service",
    body: "Managed development environments for fast iteration — CI/CD, observability, and runtime included.",
    bullets: [
      "Managed runtime + databases",
      "Containerized hosting",
      "Built-in observability",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Macbook with code on screen",
  },
  {
    badge: "SaaS",
    title: "Software as a Service",
    body: "Enterprise-ready applications, delivered as a service. Multi-tenant, hardened, continuously shipped.",
    bullets: [
      "Multi-tenant architecture",
      "Enterprise SSO + audit",
      "Continuous delivery",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Abstract digital interface with cyan tones",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full bg-night-soft/40 py-20 md:py-28 lg:py-32"
    >
      {/* faint top gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night to-transparent"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10">
          <Reveal y={20} className="md:col-span-7">
            <SectionLabel label="What We" highlight="Offer" />
            <h2 className="text-section-display mt-5 text-white">
              Tailored services for your business.
            </h2>
          </Reveal>
          <Reveal y={20} delay={0.15} className="md:col-span-5">
            <p className="text-body-lg text-slate-400">
              We provide cloud delivery models and software solutions designed
              to meet organisations of every size and industry.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-7">
          {SERVICES.map((s, i) => (
            <Reveal key={s.badge} y={30} delay={i * 0.1}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
