import { BlogHero } from "@/components/blog/blog-hero"
import { BlogGrid } from "@/components/blog/blog-grid"
import { BlogCategories } from "@/components/blog/blog-categories"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Blog - Codedge Academy",
  description:
    "Read the latest articles on tech careers, programming tutorials, industry insights, and career advice from Codedge Academy experts.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <BlogHero />
      <BlogCategories />
      <BlogGrid />
      <Footer />
    </main>
  )
}
