import { AboutHero } from "@/components/about/about-hero"
import { OurStory } from "@/components/about/our-story"
import { OurValues } from "@/components/about/our-values"
import { TeamSection } from "@/components/about/team-section"
import { StatsSection } from "@/components/about/stats-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About Us - Codedge Academy",
  description:
    "Learn about Codedge Academy's mission to transform careers through quality tech education. Meet our team and discover our values.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <StatsSection />
      <OurStory />
      <OurValues />
      <TeamSection />
      <Footer />
    </main>
  )
}
