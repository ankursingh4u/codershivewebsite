import { Metadata } from "next";
import CompanyDetails from "@/components/legal/CompanyDetails";
import { companyInfo } from "@/lib/company-info";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CodersHive - Learn how we collect, use, and protect your personal information for our global expansion services.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-[#94A3B8] mb-8">Last updated: May 2026</p>

        <div className="prose prose-invert prose-lg max-w-none space-y-8">
          <CompanyDetails />

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p className="text-[#94A3B8]">
              CodersHive (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our global expansion services.
            </p>
            <p className="text-[#94A3B8]">
              By engaging our services, you consent to the data practices described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.1 Personal Information</h3>
            <p className="text-[#94A3B8]">We collect information you provide directly, including:</p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Name, email address, phone number</li>
              <li>Company name and business details</li>
              <li>Passport/ID copies (for incorporation services)</li>
              <li>Bank account details (for payment setup)</li>
              <li>Address and proof of address documents</li>
              <li>Tax identification numbers (PAN, GST, etc.)</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.2 Automatically Collected Information</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>IP address and browser type</li>
              <li>Device information</li>
              <li>Pages visited and time spent on our website</li>
              <li>Referral source</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
            <p className="text-[#94A3B8]">We use collected information for:</p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Providing our global expansion services</li>
              <li>Processing company incorporations in target jurisdictions</li>
              <li>Setting up payment gateways and bank accounts</li>
              <li>Communicating about your projects</li>
              <li>Sending service updates and marketing communications (with consent)</li>
              <li>Improving our services and website</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. International Data Transfers</h2>
            <p className="text-[#94A3B8]">
              Due to the nature of our global expansion services, your data may be transferred to and processed in countries outside India, including:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>United States:</strong> For Delaware incorporation, Stripe Atlas, and US-based services</li>
              <li><strong>United Kingdom:</strong> For UK Ltd formation and UK banking setup</li>
              <li><strong>United Arab Emirates:</strong> For Free Zone company setup</li>
              <li><strong>Singapore:</strong> For Pte Ltd incorporation and APAC services</li>
            </ul>
            <p className="text-[#94A3B8] mt-4">
              We ensure that international data transfers are conducted in compliance with applicable data protection laws. Our third-party partners are required to maintain appropriate security measures.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Data Sharing with Third Parties</h2>
            <p className="text-[#94A3B8]">We share your information with:</p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>Incorporation Partners:</strong> Stripe Atlas, Firstbase, Sleek, and local incorporation agents</li>
              <li><strong>Payment Providers:</strong> Stripe, Razorpay, Airwallex, Xflow</li>
              <li><strong>Banking Partners:</strong> Banks in target jurisdictions for account opening</li>
              <li><strong>Government Authorities:</strong> As required for registration and compliance</li>
              <li><strong>Professional Advisors:</strong> Legal and accounting partners when necessary</li>
            </ul>
            <p className="text-[#94A3B8] mt-4">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Data Security</h2>
            <p className="text-[#94A3B8]">
              We implement appropriate technical and organizational measures to protect your data, including:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Encryption of data in transit and at rest</li>
              <li>Secure access controls and authentication</li>
              <li>Regular security assessments</li>
              <li>Employee training on data protection</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Data Retention</h2>
            <p className="text-[#94A3B8]">
              We retain your personal information for as long as necessary to provide our services and fulfill legal obligations:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Active client records: Duration of engagement plus 7 years</li>
              <li>Incorporation documents: Indefinitely (as per legal requirements)</li>
              <li>Financial records: 8 years (as per Indian accounting standards)</li>
              <li>Marketing contacts: Until consent is withdrawn</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Your Rights</h2>
            <p className="text-[#94A3B8]">You have the right to:</p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Access your personal information</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data (subject to legal retention requirements)</li>
              <li>Object to processing for marketing purposes</li>
              <li>Request data portability</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>
            <p className="text-[#94A3B8] mt-4">
              To exercise these rights, contact us at {companyInfo.privacyEmail}.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Cookies</h2>
            <p className="text-[#94A3B8]">
              Our website uses cookies to enhance your experience. We use:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>Essential cookies:</strong> Required for website functionality</li>
              <li><strong>Analytics cookies:</strong> To understand website usage</li>
              <li><strong>Marketing cookies:</strong> For personalized advertising (with consent)</li>
            </ul>
            <p className="text-[#94A3B8] mt-4">
              You can manage cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Children&apos;s Privacy</h2>
            <p className="text-[#94A3B8]">
              Our services are not directed to individuals under 18. We do not knowingly collect information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Changes to This Policy</h2>
            <p className="text-[#94A3B8]">
              We may update this Privacy Policy periodically. We will notify you of significant changes via email or website notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Contact Us</h2>
            <p className="text-[#94A3B8]">
              For privacy-related inquiries:<br />
              Email: {companyInfo.privacyEmail}<br />
              General Email: {companyInfo.email}<br />
              Phone: {companyInfo.phone}<br />
              Registered Office: {companyInfo.registeredOffice}<br />
              GST No: {companyInfo.gst}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
