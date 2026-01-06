"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How long does it take to incorporate a company internationally?",
    answer:
      "The timeline varies by jurisdiction. US Delaware LLC through Stripe Atlas takes about 2-3 weeks. UK Ltd company takes 1-2 weeks. UAE Free Zone setup typically takes 2-4 weeks. Singapore Pte Ltd formation takes about 1-2 weeks. We handle all the paperwork and compliance requirements to expedite the process.",
  },
  {
    question: "Do I need to travel to the target country for incorporation?",
    answer:
      "No, most incorporations can be completed remotely. We handle all documentation, notarization, and filing requirements on your behalf. For certain jurisdictions like UAE, you may need to provide apostilled documents, which we can guide you through obtaining locally in India.",
  },
  {
    question: "What payment gateways work best for Indian businesses going global?",
    answer:
      "We recommend a combination approach: Stripe (through Atlas) for US and European markets, Razorpay International for multi-country coverage, Airwallex for multi-currency accounts and FX management, and Xflow for seamless INR-USD conversions. The best mix depends on your specific target markets and transaction volumes.",
  },
  {
    question: "How do you handle FIRC and forex compliance?",
    answer:
      "FIRC (Foreign Inward Remittance Certificate) compliance is critical for Indian businesses receiving international payments. We work with authorized dealer banks and payment processors to ensure all your international receipts are properly documented, helping you maintain GST and income tax compliance while avoiding regulatory issues.",
  },
  {
    question: "Can you help with existing international businesses that need restructuring?",
    answer:
      "Yes, we work with businesses at all stages. Whether you have an existing international structure that needs optimization, or you need to migrate from one jurisdiction to another, we can help assess your current setup and recommend improvements for tax efficiency, compliance, and operational effectiveness.",
  },
  {
    question: "What ongoing support do you provide after setup?",
    answer:
      "Our engagement doesn't end at setup. We offer ongoing support including annual compliance filings, registered agent services, accounting coordination, payment gateway optimization, marketing campaign management, and strategic advisory for your international growth. We become your long-term global expansion partner.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-32 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-[#94A3B8] text-lg">
            Everything you need to know about taking your business global.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="glass rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <svg
                      className="w-5 h-5 text-[#7C3AED]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-[#94A3B8]">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
