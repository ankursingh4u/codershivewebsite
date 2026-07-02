import { Metadata } from "next";
import CompanyDetails from "@/components/legal/CompanyDetails";
import { companyInfo } from "@/lib/company-info";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund Policy for CodersHive global expansion services including international incorporation, cross-border payments, and marketing services.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        <p className="text-[#94A3B8] mb-8">Last updated: May 2026</p>

        <div className="prose prose-invert prose-lg max-w-none space-y-8">
          <CompanyDetails />

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Overview</h2>
            <p className="text-[#94A3B8]">
              At CodersHive, we are committed to delivering high-quality global expansion services. This Refund Policy outlines the conditions under which refunds may be issued for our international consulting, incorporation, payment setup, infrastructure, and marketing services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. International Service Refund Conditions</h2>
            <p className="text-[#94A3B8]">Refunds for our international services are subject to the following conditions:</p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.1 Pre-Commencement Cancellation</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Full refund (minus 5% processing fee) if cancelled within 48 hours of payment and before any work has commenced.</li>
              <li>75% refund if cancelled after 48 hours but before project kickoff meeting.</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.2 Post-Commencement Cancellation</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Refunds are calculated on a milestone basis (see Section 4).</li>
              <li>Work completed up to the point of cancellation will be billed at full rate.</li>
              <li>No refund for services already delivered or third-party fees already paid on client&apos;s behalf.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Third-Party Fees (Non-Refundable)</h2>
            <p className="text-[#94A3B8]">
              The following fees paid to third parties are <strong>non-refundable</strong> through CodersHive, regardless of project status:
            </p>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>Government Filing Fees:</strong> State/country registration fees, trademark filing fees, business license fees.</li>
              <li><strong>Stripe Atlas Fees:</strong> Stripe Atlas formation fee (currently $500 USD) once application is submitted.</li>
              <li><strong>Registered Agent Fees:</strong> Annual registered agent service fees in any jurisdiction.</li>
              <li><strong>Platform Subscription Fees:</strong> Shopify, Webflow, or other platform fees paid on client&apos;s behalf.</li>
              <li><strong>Payment Gateway Fees:</strong> Setup or activation fees for Razorpay, Airwallex, Xflow, etc.</li>
              <li><strong>Bank Account Opening Fees:</strong> Fees charged by banks for international account opening.</li>
            </ul>
            <p className="text-[#94A3B8] mt-4">
              For any refunds related to third-party services, clients must contact the respective service providers directly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Milestone-Based Refund Structure</h2>
            <p className="text-[#94A3B8]">Our services are delivered in milestones. Refund eligibility is based on milestones completed:</p>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-[#94A3B8] border-collapse">
                <thead>
                  <tr className="border-b border-[#374151]">
                    <th className="text-left py-3 px-4 text-white">Milestone Stage</th>
                    <th className="text-left py-3 px-4 text-white">Refund Eligibility</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#374151]">
                    <td className="py-3 px-4">Discovery & Planning (10%)</td>
                    <td className="py-3 px-4">90% refund available</td>
                  </tr>
                  <tr className="border-b border-[#374151]">
                    <td className="py-3 px-4">Documentation & Application (30%)</td>
                    <td className="py-3 px-4">60% refund available</td>
                  </tr>
                  <tr className="border-b border-[#374151]">
                    <td className="py-3 px-4">Processing & Implementation (60%)</td>
                    <td className="py-3 px-4">30% refund available</td>
                  </tr>
                  <tr className="border-b border-[#374151]">
                    <td className="py-3 px-4">Completion & Handover (90%)</td>
                    <td className="py-3 px-4">No refund available</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Post-Delivery Support (100%)</td>
                    <td className="py-3 px-4">No refund available</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Currency of Refunds</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Refunds will be processed in the same currency as the original payment.</li>
              <li>For payments made in INR, refunds will be in INR.</li>
              <li>For payments made in foreign currencies (USD, GBP, AED, SGD), refunds will be in the same currency at the exchange rate prevailing on the refund processing date.</li>
              <li>Exchange rate differences between payment and refund dates are borne by the client.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Timeline for Cross-Border Refunds</h2>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li><strong>Domestic (India):</strong> Refunds processed within 7-10 business days.</li>
              <li><strong>International Wire Transfers:</strong> Refunds processed within 15-20 business days due to international banking procedures.</li>
              <li><strong>Credit Card Refunds:</strong> Refunds processed within 5-7 business days; may take additional 1-2 billing cycles to reflect.</li>
              <li>Cross-border refunds may be subject to intermediary bank charges, which will be deducted from the refund amount.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Service-Specific Refund Terms</h2>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">7.1 International Incorporation</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Once incorporation documents are submitted to government authorities, no refund is available for consulting fees.</li>
              <li>If incorporation is rejected by authorities due to reasons within our control, we will re-file at no additional consulting fee.</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">7.2 Payment Gateway Setup</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>If gateway application is rejected, consulting fees for reapplication (with corrections) will be charged at 50% of original fee.</li>
              <li>No refund if client fails to provide required documentation.</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">7.3 Marketing Services</h3>
            <ul className="list-disc pl-6 text-[#94A3B8] space-y-2">
              <li>Retainer fees are non-refundable once the billing period has begun.</li>
              <li>Ad spend budgets paid to platforms (Google, Meta) are non-refundable through us.</li>
              <li>Project-based work follows the milestone structure above.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. How to Request a Refund</h2>
            <p className="text-[#94A3B8]">To request a refund:</p>
            <ol className="list-decimal pl-6 text-[#94A3B8] space-y-2">
              <li>Email your refund request to {companyInfo.billingEmail}</li>
              <li>Include your project ID, invoice number, and reason for refund request</li>
              <li>Our team will review and respond within 3 business days</li>
              <li>Approved refunds will be processed within the timelines mentioned in Section 6</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Disputes</h2>
            <p className="text-[#94A3B8]">
              If you disagree with our refund decision, you may escalate the matter by emailing {companyInfo.legalEmail}. We will review the case and provide a final decision within 10 business days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Contact Information</h2>
            <p className="text-[#94A3B8]">
              For refund inquiries:<br />
              Email: {companyInfo.billingEmail}<br />
              For disputes: {companyInfo.legalEmail}<br />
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
