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
  Brain,
  BarChart3,
  Cpu,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Data Science & AI Course | Codedge Academy",
  description:
    "Master Data Science, Machine Learning, and AI with Python. Learn from industry experts with 100% placement assistance.",
}

export default function DataScienceAIPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">High Demand Career</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Data Science & AI</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty">
              Transform data into insights and build intelligent systems with Machine Learning and Artificial
              Intelligence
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
              <p className="text-2xl font-bold text-foreground">8 Months</p>
              <p className="text-sm text-muted-foreground">Duration</p>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">Live Projects</p>
              <p className="text-sm text-muted-foreground">Hands-on</p>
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
              Dive deep into the world of Data Science and Artificial Intelligence. Learn Python programming, data
              analysis, machine learning algorithms, deep learning, and natural language processing. Build real-world AI
              applications and work on industry projects to gain practical experience.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="p-6 text-center">
                <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Machine Learning</h3>
                <p className="text-sm text-muted-foreground">Supervised, Unsupervised, Deep Learning</p>
              </Card>
              <Card className="p-6 text-center">
                <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Data Analysis</h3>
                <p className="text-sm text-muted-foreground">Pandas, NumPy, Data Visualization</p>
              </Card>
              <Card className="p-6 text-center">
                <Cpu className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">AI Applications</h3>
                <p className="text-sm text-muted-foreground">NLP, Computer Vision, Deployment</p>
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
                  module: "Module 1: Python & Statistics",
                  topics: ["Python Programming", "Statistics & Probability", "Data Structures", "SQL Basics"],
                },
                {
                  module: "Module 2: Data Analysis",
                  topics: ["Pandas & NumPy", "Data Cleaning", "Exploratory Data Analysis", "Data Visualization"],
                },
                {
                  module: "Module 3: Machine Learning",
                  topics: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering"],
                },
                {
                  module: "Module 4: Deep Learning",
                  topics: ["Neural Networks", "TensorFlow & Keras", "CNNs", "RNNs & LSTMs"],
                },
                {
                  module: "Module 5: Advanced AI",
                  topics: ["Natural Language Processing", "Computer Vision", "Transformers", "GANs"],
                },
                {
                  module: "Module 6: Deployment & MLOps",
                  topics: ["Model Deployment", "Flask/FastAPI", "Docker", "Cloud Platforms"],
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
                Join the AI revolution and become a sought-after Data Scientist
              </p>
              <div className="mb-8">
                <p className="text-4xl font-bold text-primary mb-2">₹95,000</p>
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
