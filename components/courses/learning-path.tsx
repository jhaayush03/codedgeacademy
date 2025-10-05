import { BookOpen, Video, Code, Award } from "lucide-react"

export function LearningPath() {
  const steps = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "Master concepts through live interactive sessions and recorded lectures",
    },
    {
      icon: Video,
      title: "Practice",
      description: "Work on real-world projects and assignments to build your portfolio",
    },
    {
      icon: Code,
      title: "Build",
      description: "Create industry-ready projects with guidance from expert mentors",
    },
    {
      icon: Award,
      title: "Get Hired",
      description: "Receive placement assistance and land your dream job at top companies",
    },
  ]

  return (
    <section className="py-20 gradient-bg text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Learning Journey</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            Follow our proven 4-step process to transform your career
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center space-y-4 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-2">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
