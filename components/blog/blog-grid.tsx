import { BlogCard } from "@/components/blog/blog-card"

export function BlogGrid() {
  const posts = [
    {
      id: "1",
      title: "Complete Guide to Learning Data Science in 2025",
      excerpt:
        "Everything you need to know about starting your data science journey, from prerequisites to landing your first job.",
      category: "Career Advice",
      author: "Priya Sharma",
      date: "Jan 5, 2025",
      readTime: "8 min read",
      image: "/data-science-learning-workspace-laptop.jpg",
    },
    {
      id: "2",
      title: "Top 10 JavaScript Frameworks to Learn in 2025",
      excerpt:
        "An in-depth comparison of the most popular JavaScript frameworks and which one you should learn based on your goals.",
      category: "Tutorials",
      author: "Amit Patel",
      date: "Jan 3, 2025",
      readTime: "10 min read",
      image: "/javascript-code-editor-colorful-syntax.jpg",
    },
    {
      id: "3",
      title: "How to Crack Technical Interviews at Top Tech Companies",
      excerpt:
        "Proven strategies and tips from industry experts to help you ace your next technical interview at FAANG companies.",
      category: "Career Advice",
      author: "Rajesh Kumar",
      date: "Dec 28, 2024",
      readTime: "12 min read",
      image: "/professional-interview-preparation-workspace.jpg",
    },
    {
      id: "4",
      title: "Understanding Cloud Computing: AWS vs Azure vs GCP",
      excerpt:
        "A comprehensive comparison of the three major cloud platforms to help you choose the right one for your career.",
      category: "Industry Trends",
      author: "Sneha Reddy",
      date: "Dec 25, 2024",
      readTime: "15 min read",
      image: "/cloud-computing-server-infrastructure.jpg",
    },
    {
      id: "5",
      title: "Building Your First Machine Learning Model: A Step-by-Step Guide",
      excerpt:
        "Learn how to build, train, and deploy your first ML model with Python and scikit-learn in this beginner-friendly tutorial.",
      category: "Tutorials",
      author: "Sneha Reddy",
      date: "Dec 20, 2024",
      readTime: "20 min read",
      image: "/machine-learning-model-training-visualization.jpg",
    },
    {
      id: "6",
      title: "The Rise of Generative AI: What It Means for Your Career",
      excerpt:
        "Explore how generative AI is transforming industries and what skills you need to stay relevant in the AI era.",
      category: "Industry Trends",
      author: "Priya Sharma",
      date: "Dec 18, 2024",
      readTime: "9 min read",
      image: "/generative-ai-neural-network-abstract.jpg",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
