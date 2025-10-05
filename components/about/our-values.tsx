import { Target, Heart, Lightbulb, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function OurValues() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, from curriculum design to student support. Quality education is our top priority.",
    },
    {
      icon: Heart,
      title: "Student-Centric",
      description:
        "Every decision we make puts our students first. Their success is our success, and we're committed to their career growth.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We continuously update our courses with the latest technologies and teaching methods to stay ahead of industry trends.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "We foster a supportive learning community where students, mentors, and alumni collaborate and grow together.",
    },
  ]

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide everything we do at Codedge Academy
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <Card key={index} className="bg-background hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
