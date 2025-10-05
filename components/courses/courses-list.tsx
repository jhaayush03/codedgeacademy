import { CourseCard } from "@/components/courses/course-card"

export function CoursesList() {
  const courses = [
    {
      id: "data-science",
      title: "Data Science and GenAI Master Certification Program",
      description:
        "Master data science, machine learning, deep learning, and generative AI with hands-on projects. Learn Python, SQL, statistics, and work on real industry projects.",
      duration: "12 Months",
      level: "Beginner to Advanced",
      students: "2,500+",
      rating: 4.9,
      reviews: 450,
      image: "/data-science-analytics-dashboard-with-charts.jpg",
      highlights: [
        "Work on Real 8 Industry Projects",
        "Master GenAI & OpenAI",
        "Learn from Industry Experts",
        "100% Placement Assistance",
        "Industry-Ready Certification from top MNCs",
      ],
      skills: ["Python", "Machine Learning", "Deep Learning", "GenAI", "SQL", "Statistics", "TensorFlow", "PyTorch"],
      eligibility: "Open for All",
      startDate: "Next Batch: Jan 15, 2025",
      emi: "Starting at ₹8,999/month",
    },
    {
      id: "full-stack",
      title: "Full Stack Software Development Master Certification",
      description:
        "Become a full-stack developer with MERN stack, Next.js, TypeScript, and modern web technologies. Build production-ready applications with industry best practices.",
      duration: "10 Months",
      level: "Intermediate",
      students: "3,200+",
      rating: 4.8,
      reviews: 520,
      image: "/web-development-code-editor-with-modern-interface.jpg",
      highlights: [
        "Work on Real 6 Startup Projects",
        "Master MERN Stack & Next.js",
        "Get Job Ready for Top MNCs",
        "Unlimited Mock Interviews",
        "Access to 10,000+ coding questions",
      ],
      skills: ["React", "Node.js", "MongoDB", "Express", "Next.js", "TypeScript", "REST APIs", "System Design"],
      eligibility: "Basic programming knowledge required",
      startDate: "Next Batch: Jan 20, 2025",
      emi: "Starting at ₹7,999/month",
    },
    {
      id: "cloud",
      title: "Cloud Computing & DevOps Engineering Master Certification Program",
      description:
        "Master AWS, Azure, Docker, Kubernetes, and CI/CD pipelines. Learn cloud architecture, infrastructure as code, and become a certified cloud engineer.",
      duration: "8 Months",
      level: "Intermediate",
      students: "1,800+",
      rating: 4.9,
      reviews: 380,
      image: "/cloud-computing-infrastructure-network-diagram.jpg",
      highlights: [
        "Work on Real 5 Cloud Projects",
        "Master AWS & Azure",
        "Learn Docker & Kubernetes",
        "Get AWS Certified",
        "Unlimited mock interviews",
      ],
      skills: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD", "Terraform", "Jenkins", "Linux"],
      eligibility: "Basic IT knowledge required",
      startDate: "Next Batch: Feb 1, 2025",
      emi: "Starting at ₹6,999/month",
    },
    {
      id: "ai-ml",
      title: "Artificial Intelligence & Machine Learning Program",
      description:
        "Deep dive into AI and ML with advanced algorithms, neural networks, computer vision, and NLP. Build intelligent systems and deploy ML models at scale.",
      duration: "11 Months",
      level: "Advanced",
      students: "1,500+",
      rating: 4.9,
      reviews: 320,
      image: "/artificial-intelligence-neural-network-visualization.jpg",
      highlights: [
        "Work on Real 7 AI Projects",
        "Master Deep Learning & NLP",
        "Learn Computer Vision",
        "Deploy ML Models at Scale",
        "Get certified by top tech companies",
      ],
      skills: [
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "Computer Vision",
        "TensorFlow",
        "PyTorch",
        "MLOps",
        "Model Deployment",
      ],
      eligibility: "Programming & Math background required",
      startDate: "Next Batch: Jan 25, 2025",
      emi: "Starting at ₹9,499/month",
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity & Ethical Hacking Certification",
      description:
        "Learn ethical hacking, penetration testing, network security, and cybersecurity best practices. Become a certified security professional and protect organizations from cyber threats.",
      duration: "9 Months",
      level: "Intermediate to Advanced",
      students: "1,200+",
      rating: 4.8,
      reviews: 280,
      image: "/cybersecurity-network-protection-shield.jpg",
      highlights: [
        "Work on Real 6 Security Projects",
        "Master Ethical Hacking",
        "Learn Penetration Testing",
        "Get CEH Certified",
        "100% Job Assistance",
      ],
      skills: [
        "Ethical Hacking",
        "Penetration Testing",
        "Network Security",
        "Cryptography",
        "Security Tools",
        "Incident Response",
        "SIEM",
        "Compliance",
      ],
      eligibility: "Basic networking knowledge required",
      startDate: "Next Batch: Feb 5, 2025",
      emi: "Starting at ₹7,499/month",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-12">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}
