"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function FloatingEnquiryButton() {
  return (
    <Link href="/enquiry">
      <Button className="fixed bottom-6 left-6 h-14 px-6 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground z-50 font-semibold group">
        <Phone className="h-5 w-5 mr-2 group-hover:animate-pulse" />
        Enquire Now
      </Button>
    </Link>
  )
}
