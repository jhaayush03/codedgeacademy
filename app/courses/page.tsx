import { CoursesHero } from "@/components/courses/courses-hero"
import { CoursesList } from "@/components/courses/courses-list"
import { CourseCategories } from "@/components/courses/course-categories"
import { LearningPath } from "@/components/courses/learning-path"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Courses - Codedge Academy",
  description:
    "Explore our industry-focused tech courses in Data Science, Full Stack Development, Cloud Computing, AI/ML, and Cybersecurity. Transform your career with hands-on projects.",
}

export default function CoursesPage() {
  return (
    <main className="min-h-screen">
      <CoursesHero />
      <CourseCategories />
      <CoursesList />
      <LearningPath />
      <Footer />
    </main>
  )
}
