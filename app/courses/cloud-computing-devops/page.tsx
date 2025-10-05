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
  Cloud,
  Server,
  GitBranch,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Cloud Computing & DevOps Course | Codedge Academy",
  description:
    "Master AWS, Azure, Docker, Kubernetes, and CI/CD pipelines. Become a DevOps engineer with 100% placement assistance.",
}

export default function CloudComputingDevOpsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">Future of IT</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Cloud Computing & DevOps</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty">
              Master cloud platforms and DevOps practices to build, deploy, and manage scalable applications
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
              <p className="text-2xl font-bold text-foreground">Live Projects</p>
              <p className="text-sm text-muted-foreground">Real-world</p>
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
              Learn to architect, deploy, and manage applications on cloud platforms like AWS and Azure. Master DevOps
              tools and practices including Docker, Kubernetes, CI/CD pipelines, and infrastructure as code. Prepare for
              AWS and Azure certifications while building real-world projects.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="p-6 text-center">
                <Cloud className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Cloud Platforms</h3>
                <p className="text-sm text-muted-foreground">AWS, Azure, GCP</p>
              </Card>
              <Card className="p-6 text-center">
                <Server className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Containerization</h3>
                <p className="text-sm text-muted-foreground">Docker, Kubernetes, Microservices</p>
              </Card>
              <Card className="p-6 text-center">
                <GitBranch className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">CI/CD Pipelines</h3>
                <p className="text-sm text-muted-foreground">Jenkins, GitLab CI, GitHub Actions</p>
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
                  module: "Module 1: Cloud Fundamentals",
                  topics: ["Cloud Computing Basics", "AWS Core Services", "Azure Fundamentals", "Cloud Architecture"],
                },
                {
                  module: "Module 2: Linux & Scripting",
                  topics: ["Linux Administration", "Shell Scripting", "Python for DevOps", "Automation"],
                },
                {
                  module: "Module 3: Containerization",
                  topics: ["Docker Fundamentals", "Docker Compose", "Kubernetes", "Container Orchestration"],
                },
                {
                  module: "Module 4: CI/CD & Automation",
                  topics: ["Git & Version Control", "Jenkins", "GitLab CI/CD", "GitHub Actions"],
                },
                {
                  module: "Module 5: Infrastructure as Code",
                  topics: ["Terraform", "Ansible", "CloudFormation", "Configuration Management"],
                },
                {
                  module: "Module 6: Monitoring & Security",
                  topics: ["Monitoring Tools", "Logging", "Cloud Security", "Best Practices"],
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
                Become a DevOps engineer and accelerate your career in cloud computing
              </p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-primary mb-2">₹80,000</p>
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
