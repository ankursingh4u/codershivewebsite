"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Input, Textarea, Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  targetMarket: string;
  serviceInterest: string;
  message: string;
}

const targetMarkets = [
  { value: "", label: "Select Target Market" },
  { value: "usa", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "uae", label: "United Arab Emirates" },
  { value: "singapore", label: "Singapore" },
  { value: "multiple", label: "Multiple Markets" },
];

const serviceOptions = [
  { value: "", label: "Select Service Interest" },
  { value: "incorporation", label: "International Incorporation" },
  { value: "payments", label: "Cross-Border Payments" },
  { value: "infrastructure", label: "Global Infrastructure" },
  { value: "marketing", label: "International Marketing" },
  { value: "full-package", label: "Full Package (All Services)" },
];

export default function GlobalInquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-2xl p-6 lg:p-8"
    >
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-500"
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
          </div>
          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
          <p className="text-[#94A3B8]">
            We&apos;ve received your inquiry and will get back to you within 24 hours.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Full Name *"
              placeholder="John Doe"
              {...register("name", { required: "Name is required" })}
              error={errors.name?.message}
            />
            <Input
              label="Email Address *"
              type="email"
              placeholder="john@company.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              error={errors.email?.message}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
            />
            <Input
              label="Company Name *"
              placeholder="Your Company Pvt Ltd"
              {...register("company", { required: "Company name is required" })}
              error={errors.company?.message}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Select
              label="Target Market *"
              options={targetMarkets}
              {...register("targetMarket", { required: "Please select a target market" })}
              error={errors.targetMarket?.message}
            />
            <Select
              label="Service Interest *"
              options={serviceOptions}
              {...register("serviceInterest", { required: "Please select a service" })}
              error={errors.serviceInterest?.message}
            />
          </div>

          <Textarea
            label="Message"
            placeholder="Tell us about your business and expansion goals..."
            {...register("message")}
          />

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Submitting...
              </>
            ) : (
              <>
                Submit Inquiry
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </>
            )}
          </Button>

          <p className="text-xs text-[#94A3B8] text-center">
            By submitting this form, you agree to our{" "}
            <a href="/privacy-policy" className="text-[#7C3AED] hover:underline">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms-conditions" className="text-[#7C3AED] hover:underline">
              Terms & Conditions
            </a>
            .
          </p>
        </form>
      )}
    </motion.div>
  );
}
