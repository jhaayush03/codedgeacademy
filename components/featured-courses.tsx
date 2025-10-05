import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, ArrowRight } from "lucide-react"

export function FeaturedCourses() {
  const courses = [
    {
      id: "data-science",
      title: "Data Science & AI Master Program",
      description: "Master data science, machine learning, and AI with hands-on projects and industry mentorship.",
      duration: "12 Months",
      students: "2,500+",
      level: "Beginner to Advanced",
      image: "/data-science-analytics-dashboard-with-charts.jpg",
    },
    {
      id: "full-stack",
      title: "Full Stack Development",
      description: "Become a full-stack developer with MERN stack, Next.js, and modern web technologies.",
      duration: "10 Months",
      students: "3,200+",
      level: "Intermediate",
      image: "/web-development-code-editor-with-modern-interface.jpg",
    },
    {
      id: "cloud",
      title: "Cloud Computing & DevOps",
      description: "Master AWS, Azure, Docker, Kubernetes, and CI/CD pipelines for cloud infrastructure.",
      duration: "8 Months",
      students: "1,800+",
      level: "Intermediate",
      image: "/cloud-computing-infrastructure-network-diagram.jpg",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upskill and Transform Your Career in Latest <span className="text-primary">Technologies and Domains</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Master in-demand skills through industry-certified programs designed for working professionals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{course.level}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <CardDescription className="text-base">{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/courses#${course.id}`} className="w-full">
                  <Button variant="outline" className="w-full group bg-transparent">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/courses">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              View All Courses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
