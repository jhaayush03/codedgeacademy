import { Card, CardContent } from "@/components/ui/card"
import { Linkedin } from "lucide-react"

export function TeamSection() {
  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/professional-indian-tech-leader-portrait.jpg",
      bio: "15+ years at Google and Microsoft. Passionate about making tech education accessible.",
    },
    {
      name: "Priya Sharma",
      role: "Head of Curriculum",
      image: "/professional-woman-tech-educator-portrait.jpg",
      bio: "Former Amazon engineer with 12 years of experience in designing industry-relevant courses.",
    },
    {
      name: "Amit Patel",
      role: "Director of Placements",
      image: "/professional-indian-business-man-portrait.jpg",
      bio: "Ex-recruiter at top tech firms. Helped 8,500+ students land their dream jobs.",
    },
    {
      name: "Sneha Reddy",
      role: "Lead Instructor - Data Science",
      image: "/professional-woman-data-scientist-portrait.jpg",
      bio: "PhD in Machine Learning. 10+ years of experience in AI/ML at leading research labs.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet Our Leadership Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Industry experts dedicated to your success</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {team.map((member, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="pt-6 space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                <button className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
