import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { FeaturedCourses } from "@/components/featured-courses";
import { WhyChooseUs } from "@/components/why-choose-us";
import { PlacementPartners } from "@/components/placement-partners";
import { Testimonials } from "@/components/testimonials";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import MentorCoursesSection from "@/components/mentorcourse";
import FAQSection from "@/components/faq";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <FeaturedCourses />
      <MentorCoursesSection />
      <WhyChooseUs />
      <PlacementPartners />
      <Testimonials />
      <CTASection />
      <FAQSection />

      <Footer />
    </main>
  );
}
