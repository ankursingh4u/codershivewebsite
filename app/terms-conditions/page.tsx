import { Metadata } from "next";
import CompanyDetails from "@/components/legal/CompanyDetails";
import { companyInfo } from "@/lib/company-info";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for CodersHive global expansion services including international consulting, incorporation, payments, and marketing services.",
};

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        <p className="text-[#94A3B8] mb-8">Last updated: May 2026</p>

        <div className="prose prose-invert prose-lg max-w-none space-y-8">
          <CompanyDetails />

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p className="text-[#94A3B8]">
              Welcome to CodersHive (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;). These Terms and Conditions govern your use of our website and services related to international business expansion, including but not limited to company incorporation, cross-border payment setup, global infrastructure development, and international marketing services.
            </p>
            <p className="text-[#94A3B8]">
              By engaging our services, you agree to be bound by these Terms and Conditions. Please read them carefully before proceeding.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Services Offered</h2>
            <p className="text-[#94A3B8]">CodersHive provides the following global expansion services:</p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>International Incorporation:</strong> Assistance with company formation in the United States (Delaware LLC/C-Corp), United Kingdom (Ltd), United Arab Emirates (Free Zone), and Singapore (Pte Ltd).</li>
              <li><strong>Cross-Border Payments:</strong> Setup and integration of international payment gateways including Stripe, Razorpay International, Airwallex, and Xflow.</li>
              <li><strong>Global Infrastructure:</strong> E-commerce development (Shopify, Webflow), multi-currency configuration, and logistics integration.</li>
              <li><strong>International Marketing:</strong> Global SEO, localized PPC campaigns, and cultural branding services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. International Consulting Fees and Payment Terms</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>All fees are quoted in Indian Rupees (INR) unless otherwise specified.</li>
              <li>For international clients, fees may be quoted in USD, GBP, AED, or SGD based on the target market.</li>
              <li>Payment terms are Net 15 from invoice date unless otherwise agreed in writing.</li>
              <li>We accept payments via bank transfer (NEFT/RTGS), international wire transfer, credit/debit cards, and approved payment gateways.</li>
              <li>A minimum 50% advance payment is required before commencement of any incorporation or major project work.</li>
              <li>Exchange rate fluctuations between quote date and payment date may result in adjusted final amounts for international currency payments.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Third-Party Gateway and Service Provider Liabilities</h2>
            <p className="text-[#94A3B8]">
              Our services involve facilitation and setup of various third-party platforms and services. Please note:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>Stripe Atlas:</strong> CodersHive acts as a facilitator. All Stripe Atlas terms, conditions, and fees are governed by Stripe&apos;s policies. We are not liable for Stripe&apos;s approval decisions or policy changes.</li>
              <li><strong>Razorpay, Airwallex, Xflow:</strong> These platforms have their own terms of service. Account approval, transaction limits, and fees are subject to their respective policies.</li>
              <li><strong>Incorporation Services:</strong> While we facilitate company formation through partners like Firstbase and Sleek, government registration timelines and requirements are outside our control.</li>
              <li>Third-party fees (government filing fees, registered agent fees, platform subscription fees) are separate from our consulting fees and are non-refundable through us.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Jurisdictional Clauses</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>These Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Ajmer, Rajasthan.</li>
              <li>For services rendered in international jurisdictions (US, UK, UAE, Singapore), local laws may apply to specific aspects of service delivery.</li>
              <li>Clients are responsible for ensuring their use of our services complies with laws in their home country and target markets.</li>
              <li>Tax obligations arising from international business activities remain the sole responsibility of the client.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Currency and Exchange Rate Provisions</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Quotes in foreign currencies are valid for 7 days from the date of quotation.</li>
              <li>Exchange rates used for conversion are based on prevailing market rates at the time of payment.</li>
              <li>Clients opting to pay in currencies other than the quoted currency assume all exchange rate risks.</li>
              <li>For recurring services, rates may be adjusted quarterly based on exchange rate movements exceeding 5%.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Cross-Border Service Delivery Terms</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Services are delivered remotely unless in-person meetings are specifically agreed upon.</li>
              <li>Communication will primarily be conducted in English via email, video conferencing, and messaging platforms.</li>
              <li>Turnaround times are estimates and may vary based on third-party government agency processing times.</li>
              <li>Clients must provide accurate and complete documentation as requested. Delays in documentation submission will affect project timelines.</li>
              <li>Time zone differences will be accommodated for meetings, with IST (Indian Standard Time) as the default reference.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Intellectual Property</h2>
            <p className="text-[#94A3B8]">
              All intellectual property created as part of our services (excluding client branding and content) remains the property of CodersHive until full payment is received. Upon payment, agreed deliverables are transferred to the client.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Confidentiality</h2>
            <p className="text-[#94A3B8]">
              We maintain strict confidentiality of all client information. Client data shared for incorporation, payment setup, or other services will only be used for the stated purposes and shared with necessary third-party service providers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Limitation of Liability</h2>
            <p className="text-[#94A3B8]">
              CodersHive&apos;s liability is limited to the fees paid for the specific service in question. We are not liable for indirect, consequential, or incidental damages, lost profits, or business interruption arising from our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Amendments</h2>
            <p className="text-[#94A3B8]">
              We reserve the right to update these Terms and Conditions. Continued use of our services after changes constitutes acceptance of the updated terms. Significant changes will be communicated via email to active clients.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Contact Information</h2>
            <p className="text-[#94A3B8]">
              For questions regarding these Terms and Conditions, please contact us at:
            </p>
            <p className="text-[#94A3B8]">
              Email: {companyInfo.legalEmail}<br />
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
