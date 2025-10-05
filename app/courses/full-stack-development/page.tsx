import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Clock,
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  Calendar,
  TrendingUp,
  Code,
  Database,
  Globe,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Full Stack Development Course | Codedge Academy",
  description:
    "Master Full Stack Development with MERN Stack, Next.js, and modern web technologies. 100% placement assistance.",
}

export default function FullStackDevelopmentPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">Most Popular Course</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Full Stack Development</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty">
              Master the complete web development stack from frontend to backend and become a versatile full stack
              developer
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/enquiry">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Enroll Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Download className="mr-2 h-4 w-4" />
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">6 Months</p>
              <p className="text-sm text-muted-foreground">Duration</p>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">Live Classes</p>
              <p className="text-sm text-muted-foreground">Interactive</p>
            </div>
            <div className="text-center">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">Certificate</p>
              <p className="text-sm text-muted-foreground">Industry Recognized</p>
            </div>
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Placement Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">Course Overview</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our Full Stack Development course is designed to transform you into a complete web developer. You'll learn
              both frontend and backend technologies, including React, Node.js, Express, MongoDB, and modern deployment
              practices. With hands-on projects and real-world applications, you'll build a strong portfolio that
              showcases your skills to potential employers.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="p-6 text-center">
                <Code className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Frontend Development</h3>
                <p className="text-sm text-muted-foreground">React, Next.js, Tailwind CSS, TypeScript</p>
              </Card>
              <Card className="p-6 text-center">
                <Database className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Backend Development</h3>
                <p className="text-sm text-muted-foreground">Node.js, Express, MongoDB, REST APIs</p>
              </Card>
              <Card className="p-6 text-center">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Deployment & DevOps</h3>
                <p className="text-sm text-muted-foreground">Git, Docker, AWS, CI/CD Pipelines</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Curriculum</h2>
            <div className="space-y-4">
              {[
                {
                  module: "Module 1: Frontend Fundamentals",
                  topics: ["HTML5 & CSS3", "JavaScript ES6+", "Responsive Design", "Git & GitHub"],
                },
                {
                  module: "Module 2: React & Modern Frontend",
                  topics: ["React Fundamentals", "Hooks & State Management", "React Router", "Redux Toolkit"],
                },
                {
                  module: "Module 3: Advanced Frontend",
                  topics: ["Next.js 14", "TypeScript", "Tailwind CSS", "Performance Optimization"],
                },
                {
                  module: "Module 4: Backend Development",
                  topics: ["Node.js & Express", "RESTful APIs", "Authentication & Authorization", "MongoDB & Mongoose"],
                },
                {
                  module: "Module 5: Full Stack Integration",
                  topics: ["API Integration", "File Uploads", "Real-time Features", "Payment Integration"],
                },
                {
                  module: "Module 6: Deployment & DevOps",
                  topics: ["Docker Basics", "AWS Deployment", "CI/CD Pipelines", "Monitoring & Logging"],
                },
              ].map((item, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-3">{item.module}</h3>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {item.topics.map((topic, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Enrollment */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Your Journey?</h2>
              <p className="text-muted-foreground mb-6">
                Join thousands of successful developers who started their career with Codedge Academy
              </p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-primary mb-2">₹75,000</p>
                <p className="text-muted-foreground">One-time payment • EMI options available</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/enquiry">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <Calendar className="mr-2 h-4 w-4" />
                    Enroll Now
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline">
                    Talk to Counselor
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
