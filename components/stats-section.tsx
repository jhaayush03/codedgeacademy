import { Users, Award, Briefcase, TrendingUp } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Students Enrolled",
    },
    {
      icon: Award,
      value: "98%",
      label: "Success Rate",
    },
    {
      icon: Briefcase,
      value: "500+",
      label: "Hiring Partners",
    },
    {
      icon: TrendingUp,
      value: "150%",
      label: "Average Salary Hike",
    },
  ]

  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                <stat.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
