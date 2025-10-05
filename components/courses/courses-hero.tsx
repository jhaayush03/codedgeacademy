import { GraduationCap } from "lucide-react"

export function CoursesHero() {
  return (
    <section className="gradient-bg text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">
            Upskill and Transform Your Career in Latest <span className="text-primary">Technologies</span>
          </h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            Master in-demand skills through industry-certified programs with real-world projects, expert mentorship, and
            100% placement assistance
          </p>
        </div>
      </div>
    </section>
  )
}
