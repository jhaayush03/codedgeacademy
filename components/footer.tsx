import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="gradient-bg border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              <span className="text-white">Codedge</span>
              <span style={{ color: "var(--brand-primary)" }}>Academy</span>
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Transform your career with industry-focused tech education. Learn
              from experts and work on real-world projects.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/courses"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">
              Popular Courses
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/courses#data-science"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Data Science
                </Link>
              </li>
              <li>
                <Link
                  href="/courses#full-stack"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Full Stack Development
                </Link>
              </li>
              <li>
                <Link
                  href="/courses#cloud"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  Cloud Computing
                </Link>
              </li>
              <li>
                <Link
                  href="/courses#ai-ml"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  AI & Machine Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail
                  className="h-4 w-4 flex-shrink-0 mt-0.5"
                  style={{ color: "var(--brand-primary)" }}
                />
                <a
                  href="mailto:info@codedgeacademy.com"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  info@codedgeacademy.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone
                  className="h-4 w-4 flex-shrink-0 mt-0.5"
                  style={{ color: "var(--brand-primary)" }}
                />
                <a
                  href="tel:+911234567890"
                  className="text-sm text-white/80 hover:text-[var(--brand-primary)] transition-colors"
                >
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="h-4 w-4 flex-shrink-0 mt-0.5"
                  style={{ color: "var(--brand-primary)" }}
                />
                <span className="text-sm text-white/80">
                  Bangalore, Karnataka, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-white/70">
              © {new Date().getFullYear()} Codedge Academy. All rights reserved.
            </p>

            {/* Policy Links */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <Link
                href="/terms-and-conditions"
                className="text-sm text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/privacy-policy"
                className="text-sm text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookie-policy"
                className="text-sm text-white/70 hover:text-[var(--brand-primary)] transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
