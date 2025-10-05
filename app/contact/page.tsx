import { ContactForm } from "@/components/forms/contact-form"
import { ContactInfo } from "@/components/forms/contact-info"
import { Footer } from "@/components/footer"
import { Mail } from "lucide-react"

export const metadata = {
  title: "Contact Us - Codedge Academy",
  description: "Get in touch with Codedge Academy. We're here to help you with any questions about our courses.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="gradient-bg text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
            <p className="text-xl text-white/80">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div className="lg:col-span-1">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
