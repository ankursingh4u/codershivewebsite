"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { companyInfo } from "@/lib/company-info";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Global Launchpad", href: "/global-launchpad" },
  { name: "Contact", href: "/contact" },
];

const legalLinks = [
  { name: "Terms & Conditions", href: "/terms-conditions" },
  { name: "Refund Policy", href: "/refund-policy" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];

const targetMarkets = [
  { name: "USA", flag: "🇺🇸" },
  { name: "UK", flag: "🇬🇧" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Singapore", flag: "🇸🇬" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: companyInfo.instagram,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] border-t border-[#374151]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">Coders</span>
                <span className="text-gradient">Hive</span>
              </div>
            </Link>
            <p className="text-[#94A3B8] text-sm mb-4">
              Your trusted partner for taking Indian businesses global. We help you expand to US, UK, UAE, and Singapore markets.
            </p>
            <div className="mb-5 space-y-2 text-sm text-[#94A3B8]">
              <p>
                <span className="font-semibold text-white">Registered Office:</span>{" "}
                {companyInfo.registeredOffice}
              </p>
              <p>
                <span className="font-semibold text-white">GST No:</span>{" "}
                {companyInfo.gst}
              </p>
              <p>
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white">
                  {companyInfo.email}
                </a>
                <span className="mx-2">|</span>
                <a href={companyInfo.phoneHref} className="hover:text-white">
                  {companyInfo.phone}
                </a>
              </p>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#7C3AED] transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#94A3B8] hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#94A3B8] hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Markets */}
          <div>
            <h3 className="text-white font-semibold mb-4">Target Markets</h3>
            <div className="grid grid-cols-2 gap-3">
              {targetMarkets.map((market) => (
                <div
                  key={market.name}
                  className="flex items-center space-x-2 text-[#94A3B8]"
                >
                  <span className="text-xl">{market.flag}</span>
                  <span className="text-sm">{market.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#374151]">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#94A3B8] text-sm">
              &copy; {new Date().getFullYear()} CodersHive. All rights reserved.
            </p>
            <p className="text-[#94A3B8] text-sm">
              {companyInfo.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
