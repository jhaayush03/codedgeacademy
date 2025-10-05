import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative gradient-bg text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider bg-primary/10 px-4 py-2 rounded-full">
                Transform Your Career
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Advance Your Career With <span className="text-primary">Real Industry Projects</span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl">
              Join India's #1 Project-Based Upskilling Platform for Working Professionals. Master in-demand tech skills
              and get hired by top companies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/enquiry">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base px-8 py-6 group"
                >
                  Get Expert Callback
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/courses">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold text-base px-8 py-6 backdrop-blur-sm"
                >
                  Explore Courses
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-white flex items-center justify-center text-xs font-bold"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-semibold">10,000+ Students</p>
                  <p className="text-white/70">Already Enrolled</p>
                </div>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="text-sm">
                <p className="font-semibold text-2xl">4.9/5</p>
                <p className="text-white/70">From 2,000+ reviews</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image/Illustration */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <img src="/professional-students-learning-coding-on-laptops-i.jpg" alt="Students learning" className="rounded-2xl shadow-2xl" />
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white text-foreground p-6 rounded-xl shadow-xl max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Play className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">500+</p>
                    <p className="text-sm text-muted-foreground">Live Sessions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
