import { Users, Award, Briefcase, Star } from "lucide-react"

export function StatsSection() {
  const stats = [
    { icon: Users, value: "10,000+", label: "Students Trained" },
    { icon: Award, value: "95%", label: "Course Completion Rate" },
    { icon: Briefcase, value: "8,500+", label: "Students Placed" },
    { icon: Star, value: "4.8/5", label: "Average Rating" },
  ]

  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
