"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "They expertly blended data analysis with human insight to generate meaningful results for our global expansion. Highly recommend their services.",
    author: "Dipti B.",
    role: "Head of Marketing",
    company: "EdTech Startup",
  },
  {
    quote:
      "20% increase in international traffic and 8% reduction in cost per lead within just 3 months of working with CodersHive.",
    author: "Kunal S.",
    role: "Management Consultant",
    company: "Business Advisory Firm",
  },
  {
    quote:
      "Tailor-made plan for our unique needs rather than a cookie-cutter solution. They truly understood our vision for global expansion.",
    author: "Ankita G.",
    role: "VP Strategic Initiatives",
    company: "Sports & Entertainment",
  },
  {
    quote:
      "Perfect blend of data and human thinking designed to work across all international markets. Their cross-border payment setup was seamless.",
    author: "Amrit S.",
    role: "Product Lead",
    company: "E-commerce Brand",
  },
  {
    quote:
      "Thoughtful design work significantly improved our global user experience. The multi-currency integration was flawless.",
    author: "Vishnu V.",
    role: "Analytics Manager",
    company: "Healthcare Services",
  },
  {
    quote:
      "Love their attention to detail and communication. They constantly challenge us with new ideas for international growth.",
    author: "Karim S.",
    role: "CEO & Founder",
    company: "Fintech Startup",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 lg:py-32 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            Trusted by businesses across India for their global expansion journey.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 lg:p-12 min-h-[300px] flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center"
              >
                {/* Quote Icon */}
                <div className="mb-6">
                  <svg
                    className="w-12 h-12 text-[#7C3AED] mx-auto opacity-50"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Quote */}
                <p className="text-xl lg:text-2xl text-white mb-8 leading-relaxed">
                  &ldquo;{testimonials[currentIndex].quote}&rdquo;
                </p>

                {/* Author */}
                <div>
                  <p className="text-lg font-semibold text-white">
                    {testimonials[currentIndex].author}
                  </p>
                  <p className="text-[#94A3B8]">
                    {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-[#7C3AED] w-8"
                    : "bg-[#374151] hover:bg-[#4B5563]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => {
              setDirection(-1);
              setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-[#7C3AED]/20 transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => {
              setDirection(1);
              setCurrentIndex((prev) => (prev + 1) % testimonials.length);
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-[#7C3AED]/20 transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
