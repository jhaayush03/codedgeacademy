import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Data Scientist at Google",
      image: "/professional-indian-woman-smiling.png",
      content:
        "Codedge Academy transformed my career completely. The hands-on projects and mentorship helped me land my dream job at Google. Highly recommended!",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "Full Stack Developer at Microsoft",
      image: "/professional-indian-man-smiling.png",
      content:
        "The curriculum is industry-focused and the instructors are amazing. I went from a beginner to getting placed at Microsoft in just 10 months.",
      rating: 5,
    },
    {
      name: "Ananya Patel",
      role: "Cloud Engineer at Amazon",
      image: "/smiling-professional-woman.png",
      content:
        "Best investment I made in my career. The placement assistance and mock interviews were invaluable. Now working at Amazon with 180% salary hike!",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our <span className="text-primary">Students Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">Hear from our successful alumni who transformed their careers</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
