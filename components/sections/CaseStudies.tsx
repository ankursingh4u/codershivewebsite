"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "50+",
    label: "Global Expansions",
    description: "Businesses launched internationally",
  },
  {
    value: "₹100Cr+",
    label: "Revenue Generated",
    description: "For our clients worldwide",
  },
  {
    value: "4",
    label: "Target Markets",
    description: "US, UK, UAE, Singapore",
  },
  {
    value: "100%",
    label: "Compliance Rate",
    description: "Regulatory adherence",
  },
  {
    value: "4X",
    label: "Organic Growth",
    description: "Average client growth",
  },
];

const trustedPartners = [
  "Stripe Atlas",
  "Razorpay",
  "Airwallex",
  "Xflow",
  "Shopify",
  "Webflow",
  "Global-e",
  "Firstbase",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function CaseStudies() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0F172A] to-[#0A1628]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Proven <span className="text-gradient">Results</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            Numbers that speak for themselves. Real impact for real businesses.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="glass rounded-2xl p-6 text-center group hover:border-[#7C3AED]/50 transition-all duration-300"
            >
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-white font-medium mb-1">{stat.label}</div>
              <div className="text-[#94A3B8] text-sm">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Case Study Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 lg:p-12 mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#7C3AED]/20 text-[#7C3AED] text-sm font-medium mb-4">
                Featured Case Study
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                D2C Brand Expansion to US Market
              </h3>
              <p className="text-[#94A3B8] mb-6">
                Helped an Indian D2C brand establish presence in the United States through Delaware incorporation, Stripe payment integration, and localized marketing strategy.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-bold text-[#7C3AED]">200%</div>
                  <div className="text-sm text-[#94A3B8]">Revenue Growth</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#EC4899]">50K+</div>
                  <div className="text-sm text-[#94A3B8]">US Customers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#10B981]">3 Months</div>
                  <div className="text-sm text-[#94A3B8]">To Launch</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-[#7C3AED]/20 to-[#EC4899]/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🇺🇸</div>
                  <div className="text-white font-semibold">US Market Entry</div>
                  <div className="text-[#94A3B8] text-sm">Delaware LLC + Stripe</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trusted Partners */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-[#94A3B8] text-sm mb-8">
            Trusted platforms and partners we work with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
            {trustedPartners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 glass rounded-lg text-[#94A3B8] hover:text-white hover:border-[#7C3AED]/50 transition-all duration-300"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
