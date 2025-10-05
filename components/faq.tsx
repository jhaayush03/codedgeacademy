"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle, Sparkles } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "Do I need to learn both AI and Machine Learning?",
    answer:
      "No. Machine Learning is a part of AI. Learning ML means you're already working within the AI domain. Our courses are structured to give you comprehensive knowledge of both fields seamlessly.",
  },
  {
    id: 2,
    question: "Do I get a job after completing the course?",
    answer:
      "We provide 100% job assistance with dedicated career support, resume building, mock interviews, and direct referrals to our hiring partners. While we cannot guarantee a job, we ensure you have the best possible chance of landing one.",
  },
  {
    id: 3,
    question: "How many students get placed after the course?",
    answer:
      "Over 85% of our students successfully transition to their desired roles within 6 months of course completion. We maintain strong relationships with 500+ hiring partners across various industries.",
  },
  {
    id: 4,
    question: "What salary can I expect after the course?",
    answer:
      "Our graduates typically see salary packages ranging from ₹6-15 LPA for entry-level positions, and ₹15-25 LPA for mid-level roles, depending on their previous experience, skills, and the company they join.",
  },
  {
    id: 5,
    question: "Is there any prerequisite for joining the course?",
    answer:
      "Basic programming knowledge and a passion for learning are all you need. We start from fundamentals and gradually progress to advanced topics, making it suitable for beginners and experienced professionals alike.",
  },
  {
    id: 6,
    question: "What is the duration of the mentorship program?",
    answer:
      "The mentorship program runs throughout your course duration and extends 3 months post-completion. You'll have 1-on-1 sessions with industry experts weekly, plus 24/7 access to our learning community.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<Number | null>(1);
  const [hoveredId, setHoveredId] = useState<Number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-blue-100 rounded-full mb-4 shadow-md">
            <HelpCircle className="w-4 h-4 text-[var(--brand-primary)]" />
            <span className="text-sm font-semibold text-[var(--brand-primary)]">
              Got Questions? We've Got Answers
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our courses and programs
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = openId === faq.id;
            const isHovered = hoveredId === faq.id;

            return (
              <div
                key={faq.id}
                className="group relative"
                onMouseEnter={() => setHoveredId(faq.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  animation: "fadeInUp 0.6s ease-out forwards",
                  animationDelay: `${index * 100}ms`,
                  opacity: 0,
                }}
              >
                {/* Animated Background Border */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                    isOpen
                      ? "bg-gradient-to-r from-[var(--brand-primary)] via-blue-500 to-[var(--brand-primary)] p-[2px] opacity-100"
                      : isHovered
                      ? "bg-gradient-to-r from-gray-300 to-gray-400 p-[2px] opacity-100"
                      : "bg-gray-200 p-[1px] opacity-50"
                  }`}
                  style={{
                    backgroundSize: isOpen ? "200% 100%" : "100% 100%",
                    animation: isOpen
                      ? "gradientShift 3s ease infinite"
                      : "none",
                  }}
                >
                  <div className="h-full w-full rounded-2xl bg-white" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-6 py-6 md:px-8 md:py-7 flex items-center justify-between gap-4 text-left transition-all duration-300"
                  >
                    {/* Icon Circle */}
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isOpen
                          ? "bg-gradient-to-br from-[var(--brand-primary)] to-blue-600 scale-110 rotate-180"
                          : isHovered
                          ? "bg-gradient-to-br from-orange-100 to-blue-100 scale-105"
                          : "bg-gray-100"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-6 h-6 text-white transition-transform duration-300" />
                      ) : (
                        <Plus
                          className={`w-6 h-6 transition-all duration-300 ${
                            isHovered
                              ? "text-[var(--brand-primary)]"
                              : "text-gray-600"
                          }`}
                        />
                      )}
                    </div>

                    {/* Question Text */}
                    <div className="flex-1">
                      <h3
                        className={`text-lg md:text-xl font-semibold transition-all duration-300 ${
                          isOpen
                            ? "text-[var(--brand-primary)]"
                            : isHovered
                            ? "text-gray-900"
                            : "text-gray-800"
                        }`}
                      >
                        {faq.question}
                      </h3>
                    </div>

                    {/* Sparkle Icon (appears on hover) */}
                    <div
                      className={`transition-all duration-500 ${
                        isHovered && !isOpen
                          ? "opacity-100 scale-100 rotate-0"
                          : "opacity-0 scale-0 rotate-180"
                      }`}
                    >
                      <Sparkles className="w-5 h-5 text-[var(--brand-primary)]" />
                    </div>
                  </button>

                  {/* Answer Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-6 md:px-8 md:pb-8 ml-16">
                      {/* Decorative Line */}
                      <div
                        className="h-1 w-20 bg-gradient-to-r from-[var(--brand-primary)] to-blue-500 rounded-full mb-4 transform origin-left transition-all duration-700"
                        style={{
                          transform: isOpen ? "scaleX(1)" : "scaleX(0)",
                        }}
                      />

                      {/* Answer Text */}
                      <p
                        className="text-gray-600 leading-relaxed transform transition-all duration-700"
                        style={{
                          transform: isOpen
                            ? "translateY(0)"
                            : "translateY(-10px)",
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <div
                    className={`h-1 bg-gradient-to-r from-[var(--brand-primary)] to-blue-500 transition-all duration-700 ${
                      isOpen ? "w-full" : "w-0"
                    }`}
                  />
                </div>

                {/* Glow Effect on Hover */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
                    isHovered && !isOpen ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    boxShadow: "0 0 40px rgba(252, 111, 8, 0.3)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "800ms" }}
        >
          <div className="inline-block bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you find the right program
            </p>
            <button
              className="px-8 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)",
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
}
