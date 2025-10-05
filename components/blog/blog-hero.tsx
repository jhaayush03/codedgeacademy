import { BookOpen } from "lucide-react"

export function BlogHero() {
  return (
    <section className="gradient-bg text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">
            Insights, Tutorials & <span className="text-primary">Career Advice</span>
          </h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            Stay updated with the latest in tech education, programming tutorials, and career guidance from industry
            experts
          </p>
        </div>
      </div>
    </section>
  )
}
