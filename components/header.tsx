"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleCourses = () => setIsCoursesOpen(!isCoursesOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll(); // Check initial scroll position
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/courses") {
      return pathname?.startsWith("/courses");
    }
    return pathname === path;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? "bg-white shadow-md backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center z-10">
            <span
              className={`text-2xl font-bold transition-colors duration-500 ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
            >
              Codedge
              <span style={{ color: "var(--brand-primary)" }}>Academy</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Courses Dropdown */}
            <div className="relative group">
              <button
                onClick={toggleCourses}
                className={`flex items-center space-x-1 font-medium transition-all duration-500 ${
                  isScrolled
                    ? "text-gray-700 hover:text-[var(--brand-primary)]"
                    : "text-white hover:text-[var(--brand-primary)]"
                } ${
                  isActive("/courses")
                    ? isScrolled
                      ? "text-[var(--brand-primary)]"
                      : "text-[var(--brand-primary)]"
                    : ""
                }`}
              >
                <span>Courses</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100">
                <div className="py-2">
                  <Link
                    href="/courses/web-development"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[var(--brand-primary)] transition-colors"
                  >
                    Web Development
                  </Link>
                  <Link
                    href="/courses/data-science"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[var(--brand-primary)] transition-colors"
                  >
                    Data Science
                  </Link>
                  <Link
                    href="/courses/mobile-apps"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[var(--brand-primary)] transition-colors"
                  >
                    Mobile Apps
                  </Link>
                  <Link
                    href="/courses/ui-ux"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[var(--brand-primary)] transition-colors"
                  >
                    UI/UX Design
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={`font-medium transition-all duration-500 relative ${
                isScrolled
                  ? "text-gray-700 hover:text-[var(--brand-primary)]"
                  : "text-white hover:text-[var(--brand-primary)]"
              } ${
                isActive("/about")
                  ? isScrolled
                    ? "text-[var(--brand-primary)]"
                    : "text-[var(--brand-primary)]"
                  : ""
              }`}
            >
              About
              {isActive("/about") && (
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                />
              )}
            </Link>

            <Link
              href="/blog"
              className={`font-medium transition-all duration-500 relative ${
                isScrolled
                  ? "text-gray-700 hover:text-[var(--brand-primary)]"
                  : "text-white hover:text-[var(--brand-primary)]"
              } ${
                isActive("/blog")
                  ? isScrolled
                    ? "text-[var(--brand-primary)]"
                    : "text-[var(--brand-primary)]"
                  : ""
              }`}
            >
              Blog
              {isActive("/blog") && (
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                />
              )}
            </Link>

            <Link
              href="/contact"
              className={`font-medium transition-all duration-500 relative ${
                isScrolled
                  ? "text-gray-700 hover:text-[var(--brand-primary)]"
                  : "text-white hover:text-[var(--brand-primary)]"
              } ${
                isActive("/contact")
                  ? isScrolled
                    ? "text-[var(--brand-primary)]"
                    : "text-[var(--brand-primary)]"
                  : ""
              }`}
            >
              Contact
              {isActive("/contact") && (
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                />
              )}
            </Link>

            {/* CTA Button */}
            <Link
              href="/enquiry"
              className="px-6 py-2.5 rounded-lg font-semibold text-white transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)",
              }}
            >
              Enquiry Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden p-2 rounded-lg transition-colors z-10 ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className={`md:hidden py-4 transition-colors duration-500 ${
              isScrolled
                ? "border-t border-gray-200"
                : "border-t border-white/20"
            }`}
          >
            <div className="flex flex-col space-y-4">
              {/* Mobile Courses */}
              <div>
                <button
                  onClick={toggleCourses}
                  className={`flex items-center justify-between w-full font-medium py-2 transition-colors duration-500 ${
                    isScrolled ? "text-gray-700" : "text-white"
                  } ${
                    isActive("/courses") ? "text-[var(--brand-primary)]" : ""
                  }`}
                >
                  <span>Courses</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isCoursesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isCoursesOpen && (
                  <div className="mt-2 ml-4 space-y-2">
                    <Link
                      href="/courses/web-development"
                      className={`block py-1.5 transition-colors duration-500 ${
                        isScrolled
                          ? "text-gray-600 hover:text-[var(--brand-primary)]"
                          : "text-white/80 hover:text-[var(--brand-primary)]"
                      }`}
                    >
                      Web Development
                    </Link>
                    <Link
                      href="/courses/data-science"
                      className={`block py-1.5 transition-colors duration-500 ${
                        isScrolled
                          ? "text-gray-600 hover:text-[var(--brand-primary)]"
                          : "text-white/80 hover:text-[var(--brand-primary)]"
                      }`}
                    >
                      Data Science
                    </Link>
                    <Link
                      href="/courses/mobile-apps"
                      className={`block py-1.5 transition-colors duration-500 ${
                        isScrolled
                          ? "text-gray-600 hover:text-[var(--brand-primary)]"
                          : "text-white/80 hover:text-[var(--brand-primary)]"
                      }`}
                    >
                      Mobile Apps
                    </Link>
                    <Link
                      href="/courses/ui-ux"
                      className={`block py-1.5 transition-colors duration-500 ${
                        isScrolled
                          ? "text-gray-600 hover:text-[var(--brand-primary)]"
                          : "text-white/80 hover:text-[var(--brand-primary)]"
                      }`}
                    >
                      UI/UX Design
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className={`font-medium py-2 transition-colors duration-500 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-[var(--brand-primary)]"
                } ${isActive("/about") ? "text-[var(--brand-primary)]" : ""}`}
              >
                About
              </Link>

              <Link
                href="/blog"
                className={`font-medium py-2 transition-colors duration-500 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-[var(--brand-primary)]"
                } ${isActive("/blog") ? "text-[var(--brand-primary)]" : ""}`}
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className={`font-medium py-2 transition-colors duration-500 ${
                  isScrolled
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-white hover:text-[var(--brand-primary)]"
                } ${isActive("/contact") ? "text-[var(--brand-primary)]" : ""}`}
              >
                Contact
              </Link>

              <Link
                href="/enquiry"
                className="px-6 py-2.5 rounded-lg font-semibold text-white text-center transition-all duration-200 shadow-md"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)",
                }}
              >
                Enquiry Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
