import Hero from "@/components/sections/Hero";
import CapabilityMarquee from "@/components/sections/CapabilityMarquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CaseStudies from "@/components/sections/CaseStudies";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Page() {
  return (
    <>
      <Hero />
      <CapabilityMarquee />
      <About />
      <Services />
      <Process />
      <CaseStudies />
      <FinalCTA />
    </>
  );
}
