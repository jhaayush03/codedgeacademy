"use client";

import React, { useState } from "react";
import { Check, Download, ArrowRight, Sparkles } from "lucide-react";

const coursesData = [
  {
    id: 1,
    category: "Top Recommended",
    title: "Master's In Artificial Intelligence",
    duration: "9 Months",
    specialization: "4 Domain Specialization",
    guarantee: "Job Guarantee Program",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    tag: "Most Popular",
  },
  {
    id: 2,
    category: "Master's Program",
    title: "Master's In Data Science",
    duration: "6 Months",
    support: "Dedicated Career Support",
    assured: "Job Assured Program",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    tag: "High Demand",
  },
  {
    id: 3,
    category: "Certification Program",
    title: "Advance Certification In Business Analytics",
    duration: "6 Months",
    support: "Dedicated Career Support",
    projects: "20+ Real World",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    tag: "Industry Ready",
  },
];

export default function MentorCoursesSection() {
  const [activeTab, setActiveTab] = useState("Top Recommended");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const tabs = ["Top Recommended", "Master's Program", "Certification Program"];

  const filteredCourses = coursesData.filter(
    (course) => course.category === activeTab
  );

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-[var(--brand-primary)]" />
            <span className="text-sm font-semibold text-[var(--brand-primary)]">
              Premium Learning Experience
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mentor-Led Courses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Specialized mentor-led courses to accelerate your career growth.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? "text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg"
              }`}
              style={{
                backgroundColor:
                  activeTab === tab ? "var(--brand-primary)" : undefined,
                animationDelay: `${index * 100}ms`,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredCard(course.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)] to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl p-[3px]">
                <div className="bg-white h-full w-full rounded-2xl" />
              </div>

              {/* Card Content */}
              <div className="relative z-10">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${course.image})` }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                  {/* Tag */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-md bg-white/20 border border-white/30 shadow-lg">
                      {course.tag}
                    </span>
                  </div>

                  {/* Animated Corner Accent */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[var(--brand-primary)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500 rounded-br-full" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[var(--brand-primary)] transition-colors duration-300">
                    {course.title}
                  </h3>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    {course.duration && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          Duration {course.duration}
                        </span>
                      </div>
                    )}
                    {course.specialization && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {course.specialization}
                        </span>
                      </div>
                    )}
                    {course.guarantee && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {course.guarantee}
                        </span>
                      </div>
                    )}
                    {course.support && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {course.support}
                        </span>
                      </div>
                    )}
                    {course.assured && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {course.assured}
                        </span>
                      </div>
                    )}
                    {course.projects && (
                      <div className="flex items-start gap-2 transform transition-transform duration-300 group-hover:translate-x-1">
                        <div className="mt-1 flex-shrink-0">
                          <Check className="w-5 h-5 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {course.projects}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                    >
                      <Download className="w-4 h-4" />
                      Brochure
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-all duration-300 transform hover:scale-105">
                      View Details
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Shine Effect */}
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                  hoveredCard === course.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
