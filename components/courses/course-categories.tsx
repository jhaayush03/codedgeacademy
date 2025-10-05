import { Database, Code, Cloud, Brain, Shield } from "lucide-react"

export function CourseCategories() {
  const categories = [
    { icon: Database, name: "Data Science", count: "1 Course" },
    { icon: Code, name: "Development", count: "1 Course" },
    { icon: Cloud, name: "Cloud & DevOps", count: "1 Course" },
    { icon: Brain, name: "AI & ML", count: "1 Course" },
    { icon: Shield, name: "Cybersecurity", count: "1 Course" },
  ]

  return (
    <section className="py-12 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-6 py-3 bg-background rounded-lg border border-border hover:border-primary transition-colors cursor-pointer"
            >
              <category.icon className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold text-foreground">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
