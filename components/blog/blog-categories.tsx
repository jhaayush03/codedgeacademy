import { Code, Briefcase, TrendingUp, Lightbulb, BookOpen } from "lucide-react"

export function BlogCategories() {
  const categories = [
    { icon: Code, name: "Tutorials", count: 45 },
    { icon: Briefcase, name: "Career Advice", count: 32 },
    { icon: TrendingUp, name: "Industry Trends", count: 28 },
    { icon: Lightbulb, name: "Tips & Tricks", count: 38 },
    { icon: BookOpen, name: "Course Updates", count: 22 },
  ]

  return (
    <section className="py-12 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category, index) => (
            <button
              key={index}
              className="flex items-center gap-3 px-6 py-3 bg-background rounded-lg border border-border hover:border-primary transition-colors"
            >
              <category.icon className="h-5 w-5 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-foreground">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.count} articles</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
