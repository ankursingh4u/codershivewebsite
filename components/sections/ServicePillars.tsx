"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";

const pillars = [
  {
    id: "incorporation",
    title: "International Incorporation",
    description:
      "Register your company in major global markets with complete compliance and legal support.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    color: "#7C3AED",
    features: [
      {
        name: "Stripe Atlas Assistance",
        description: "Delaware C-Corp formation with US bank account and Stripe setup",
      },
      {
        name: "Firstbase Setup",
        description: "Complete US company formation with registered agent services",
      },
      {
        name: "Sleek Integration",
        description: "Singapore Pte Ltd and Hong Kong company registration",
      },
      {
        name: "UK & UAE Formation",
        description: "Ltd company in UK, Free Zone setup in UAE with trade license",
      },
    ],
  },
  {
    id: "payments",
    title: "Cross-Border Payments",
    description:
      "Set up seamless international payment infrastructure with compliance-ready solutions.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
    ),
    color: "#EC4899",
    features: [
      {
        name: "Xflow Setup",
        description: "INR-to-USD multi-currency accounts for international transactions",
      },
      {
        name: "Razorpay International",
        description: "Accept payments from 100+ countries with localized checkout",
      },
      {
        name: "Airwallex Integration",
        description: "Multi-currency accounts, global cards, and FX management",
      },
      {
        name: "FIRC Compliance",
        description: "Foreign Inward Remittance Certificate management and compliance",
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Global Infrastructure",
    description:
      "Build world-class e-commerce and digital infrastructure for international markets.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
        />
      </svg>
    ),
    color: "#06B6D4",
    features: [
      {
        name: "Shopify Development",
        description: "Custom Shopify stores optimized for international markets",
      },
      {
        name: "Webflow Development",
        description: "High-converting marketing sites with multi-language support",
      },
      {
        name: "Multi-Currency Setup",
        description: "Dynamic currency conversion and localized pricing strategies",
      },
      {
        name: "Global-e Integration",
        description: "End-to-end cross-border e-commerce and logistics solution",
      },
    ],
  },
  {
    id: "marketing",
    title: "International Marketing",
    description:
      "Capture global audiences with localized marketing strategies and cultural branding.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
        />
      </svg>
    ),
    color: "#10B981",
    features: [
      {
        name: "Global SEO",
        description: "International SEO strategies with hreflang and local search optimization",
      },
      {
        name: "Localized PPC",
        description: "Google Ads and Meta campaigns tailored for target markets",
      },
      {
        name: "Cultural Branding",
        description: "Brand adaptation and messaging for different cultural contexts",
      },
      {
        name: "Content Localization",
        description: "Native content creation and translation for global audiences",
      },
    ],
  },
];

export default function ServicePillars() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Four Pillars of <span className="text-gradient">Global Success</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            Comprehensive services covering every aspect of your international expansion journey.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="space-y-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              id={pillar.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="scroll-mt-24"
            >
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
                      style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}
                    >
                      {pillar.icon}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold">{pillar.title}</h3>
                  </div>
                  <p className="text-[#94A3B8] text-lg mb-8">{pillar.description}</p>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {pillar.features.map((feature) => (
                      <div
                        key={feature.name}
                        className="p-4 rounded-xl bg-[#1F2937]/50 border border-[#374151] hover:border-[#7C3AED]/50 transition-colors duration-300"
                      >
                        <h4 className="font-semibold mb-1">{feature.name}</h4>
                        <p className="text-sm text-[#94A3B8]">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <Card variant="glass" className="aspect-square max-w-md mx-auto flex items-center justify-center">
                    <div
                      className="w-32 h-32 rounded-full flex items-center justify-center animate-pulse-glow"
                      style={{ backgroundColor: `${pillar.color}30`, color: pillar.color }}
                    >
                      <div className="w-20 h-20">{pillar.icon}</div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
