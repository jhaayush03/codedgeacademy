import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Email</p>
              <a href="mailto:info@codedgeacademy.com" className="text-sm text-muted-foreground hover:text-primary">
                info@codedgeacademy.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Phone</p>
              <a href="tel:+911234567890" className="text-sm text-muted-foreground hover:text-primary">
                +91 123 456 7890
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Address</p>
              <p className="text-sm text-muted-foreground">
                123 Tech Park, Koramangala
                <br />
                Bangalore, Karnataka 560095
                <br />
                India
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Working Hours</p>
              <p className="text-sm text-muted-foreground">
                Monday - Saturday
                <br />
                9:00 AM - 7:00 PM IST
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary text-primary-foreground">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-lg mb-2">Need Immediate Assistance?</h3>
          <p className="text-sm text-primary-foreground/80 mb-4">Call us now and speak directly with our counselors</p>
          <a href="tel:+911234567890">
            <button className="w-full bg-white text-primary hover:bg-white/90 font-semibold py-3 px-4 rounded-lg transition-colors">
              Call Now: +91 123 456 7890
            </button>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
