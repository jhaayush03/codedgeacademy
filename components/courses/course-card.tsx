import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, Calendar, CreditCard, CheckCircle2, ArrowRight } from "lucide-react"

interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  students: string
  rating: number
  reviews: number
  image: string
  highlights: string[]
  skills: string[]
  eligibility: string
  startDate: string
  emi: string
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card id={course.id} className="overflow-hidden hover:shadow-xl transition-shadow">
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left: Image */}
        <div className="lg:col-span-2 relative h-64 lg:h-auto">
          <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-full object-cover" />
          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{course.level}</Badge>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-3 p-6">
          <div className="space-y-4">
            {/* Title & Rating */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{course.title}</h3>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="font-semibold">{course.rating}/5</span>
                  <span className="text-muted-foreground">({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{course.students} enrolled</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">{course.description}</p>

            {/* Highlights */}
            <div className="grid md:grid-cols-2 gap-2">
              {course.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Key Skills You'll Master:</p>
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill, index) => (
                  <Badge key={index} variant="outline" className="bg-primary/5 text-foreground border-primary/20">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Course Info */}
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">{course.duration}</p>
                  <p className="text-xs text-muted-foreground">Duration</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-semibold text-foreground text-xs">{course.startDate}</p>
                  <p className="text-xs text-muted-foreground">Start Date</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CreditCard className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-semibold text-foreground text-xs">{course.emi}</p>
                  <p className="text-xs text-muted-foreground">EMI Available</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-semibold text-foreground text-xs">{course.eligibility}</p>
                  <p className="text-xs text-muted-foreground">Eligibility</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link href="/enquiry" className="flex-1">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group">
                  Enquire Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" className="flex-1 bg-transparent">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
