import { EnquiryForm } from "@/components/forms/enquiry-form"
import { ContactInfo } from "@/components/forms/contact-info"
import { Footer } from "@/components/footer"
import { MessageSquare } from "lucide-react"

export const metadata = {
  title: "Enquiry - Codedge Academy",
  description: "Get in touch with our experts. Fill out the enquiry form and we'll get back to you within 24 hours.",
}

export default function EnquiryPage() {
  return (
    <main className="min-h-screen">
      <section className="gradient-bg text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Enquire Now</h1>
            <p className="text-xl text-white/80">
              Take the first step towards your dream career. Our experts will guide you through the best course for your
              goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            <div className="lg:col-span-2">
              <EnquiryForm />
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
