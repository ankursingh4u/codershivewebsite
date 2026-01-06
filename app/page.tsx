import Hero from "@/components/sections/Hero";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import TrustIndicators from "@/components/sections/TrustIndicators";
import Testimonials from "@/components/sections/Testimonials";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceHighlights />
      <TrustIndicators />
      <Testimonials />
      <CaseStudies />
      <CTASection />
    </>
  );
}
