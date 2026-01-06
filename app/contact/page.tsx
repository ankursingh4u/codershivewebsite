import { Metadata } from "next";
import GlobalInquiryForm from "@/components/forms/GlobalInquiryForm";
import ContactInfo from "./ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CodersHive for your global expansion needs. Book a consultation for international incorporation, cross-border payments, global infrastructure, and international marketing services.",
  keywords: [
    "contact CodersHive",
    "global expansion consultation",
    "international business consulting",
    "book consultation",
  ],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Let&apos;s Take Your Business{" "}
            <span className="text-gradient">Global</span>
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            Ready to expand to international markets? Fill out the form below and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Form - Takes 2 columns */}
          <div className="lg:col-span-2">
            <GlobalInquiryForm />
          </div>

          {/* Contact Info - Takes 1 column */}
          <div>
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  );
}
