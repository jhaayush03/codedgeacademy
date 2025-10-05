import { BookOpen, Users, Award, Briefcase, Clock, HeadphonesIcon } from "lucide-react"

export function WhyChooseUs() {
  const features = [
    {
      icon: BookOpen,
      title: "Industry-Oriented Curriculum",
      description: "Updated curriculum engineered to teach you only what the industry demands",
    },
    {
      icon: Users,
      title: "Experienced Instructors",
      description: "Courses taught by people who have already stood at 1000+ tech professionals to guide you",
    },
    {
      icon: Award,
      title: "Industry-Ready Certification",
      description: "Get a professional certificate on completion of course recognized by top companies",
    },
    {
      icon: Briefcase,
      title: "100% Placement Assistance",
      description: "Unlimited mock interviews for your interview practice and job referrals to top MNCs",
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description: "Live interactive sessions with recorded lectures for lifetime access",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Get your doubts resolved anytime with our dedicated support team",
    },
  ]

  return (
    <section className="py-20 gradient-bg text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Codedge Academy?</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            We provide everything you need to transform your career and land your dream tech job
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
