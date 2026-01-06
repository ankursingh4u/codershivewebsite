"use client";

import { motion } from "framer-motion";

const markets = [
  {
    country: "United States",
    flag: "🇺🇸",
    features: ["Delaware LLC", "Stripe Atlas", "US Bank Account"],
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    features: ["UK Ltd Company", "UK Bank Account", "VAT Registration"],
  },
  {
    country: "United Arab Emirates",
    flag: "🇦🇪",
    features: ["Free Zone Setup", "UAE Bank Account", "Trade License"],
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    features: ["Pte Ltd Company", "SG Bank Account", "GST Registration"],
  },
];

const partners = [
  { name: "Stripe Atlas", logo: "Stripe" },
  { name: "Xflow", logo: "Xflow" },
  { name: "Razorpay", logo: "Razorpay" },
  { name: "Airwallex", logo: "Airwallex" },
  { name: "Shopify", logo: "Shopify" },
  { name: "Webflow", logo: "Webflow" },
];

export default function TrustIndicators() {
  return (
    <section className="py-20 lg:py-32 relative bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Target Markets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Expand to <span className="text-gradient">4 Major Markets</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            We specialize in helping Indian businesses establish presence in the world&apos;s most lucrative markets.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {markets.map((market, index) => (
            <motion.div
              key={market.country}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="text-5xl mb-4">{market.flag}</div>
              <h3 className="text-xl font-semibold mb-4">{market.country}</h3>
              <ul className="space-y-2">
                {market.features.map((feature) => (
                  <li key={feature} className="text-[#94A3B8] text-sm flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-green-500 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-[#374151] pt-12"
        >
          <p className="text-center text-[#94A3B8] text-sm mb-8">
            Trusted partners and platforms we work with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-[#94A3B8] hover:text-white transition-colors duration-300"
              >
                <div className="text-lg font-semibold">{partner.logo}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
