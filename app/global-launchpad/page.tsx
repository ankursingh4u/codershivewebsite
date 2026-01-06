import { Metadata } from "next";
import GlobalLaunchpadHero from "./GlobalLaunchpadHero";
import HowItWorks from "@/components/sections/HowItWorks";
import ServicePillars from "@/components/sections/ServicePillars";
import Testimonials from "@/components/sections/Testimonials";
import CaseStudies from "@/components/sections/CaseStudies";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Global Business Launchpad",
  description:
    "Take your Indian business global with our comprehensive Global Business Launchpad. International incorporation, cross-border payments, global infrastructure, and international marketing - all in one place.",
  keywords: [
    "global business launchpad",
    "Indian business expansion",
    "international incorporation",
    "cross-border payments",
    "global infrastructure",
    "international marketing",
    "Stripe Atlas India",
    "Xflow setup",
    "Airwallex India",
  ],
};

export default function GlobalLaunchpadPage() {
  return (
    <>
      <GlobalLaunchpadHero />
      <HowItWorks />
      <ServicePillars />
      <Testimonials />
      <CaseStudies />
      <FAQ />
      <CTASection />
    </>
  );
}
