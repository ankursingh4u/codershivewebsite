"use client";

import { motion } from "framer-motion";

const contactDetails = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    label: "Registered Office",
    value: "248 Hathi Khera, Guru Bhog Aata Factory, Khsra Nm 1003, Hari Kripa, Ajmer, Rajasthan, 305001",
    href: "https://maps.google.com/?q=Ajmer,Rajasthan,305001",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    label: "Phone",
    value: "+91 82792 87761",
    href: "tel:+918279287761",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    label: "Email",
    value: "hello@codershive.in",
    href: "mailto:hello@codershive.in",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
    label: "GST No",
    value: "08AATFC5639C1Z8",
    href: "#",
  },
];

const officeHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM IST" },
  { day: "Saturday", hours: "10:00 AM - 2:00 PM IST" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-8"
    >
      {/* Contact Details */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
        <div className="space-y-4">
          {contactDetails.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-start space-x-4 text-[#94A3B8] hover:text-white transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-[#7C3AED]/20 rounded-lg flex items-center justify-center text-[#7C3AED] flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-sm text-[#94A3B8]">{item.label}</div>
                <div className="text-white">{item.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Office Hours */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Office Hours</h3>
        <div className="space-y-3">
          {officeHours.map((item) => (
            <div key={item.day} className="flex justify-between text-sm">
              <span className="text-[#94A3B8]">{item.day}</span>
              <span className="text-white">{item.hours}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Target Markets */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">We Help You Expand To</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { flag: "🇺🇸", name: "USA" },
            { flag: "🇬🇧", name: "UK" },
            { flag: "🇦🇪", name: "UAE" },
            { flag: "🇸🇬", name: "Singapore" },
          ].map((market) => (
            <div
              key={market.name}
              className="flex items-center space-x-2 bg-[#1F2937]/50 rounded-lg px-3 py-2"
            >
              <span className="text-xl">{market.flag}</span>
              <span className="text-sm">{market.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
        <div className="space-y-2">
          {[
            { name: "Global Business Launchpad", href: "/global-launchpad" },
            { name: "Our Services", href: "/global-launchpad#incorporation" },
            { name: "FAQ", href: "/global-launchpad#faq" },
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-[#94A3B8] hover:text-[#7C3AED] transition-colors duration-300"
            >
              {link.name} &rarr;
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
