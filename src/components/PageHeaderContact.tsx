// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-21T16:50:09.239Z
// Section: page-header
// Category: page-header
// Template ID: page-header-c001
// Page: Contact
// Component: PageHeaderContact

import { Badge } from "@/components/ui/badge"
import { ArrowRight, Envelope, Phone } from "lucide-react"

export default function ContactPageHeader() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 size-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-48 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 sm:py-20 lg:py-24 max-w-4xl">
          {/* Optional Badge */}
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Get in Touch
          </Badge>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Connect with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Nocode Experts
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            Our team of no-code specialists is ready to assist you in transforming your business. 
            Reach out to us today and let's discuss how we can help you unlock the power of no-code solutions.
          </p>

          {/* Contact Info */}
          <div className="mt-8 flex items-center space-x-4">
            <a href="mailto:info@nocodeexperts.com" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
              <Envelope className="w-5 h-5" />
              <span>info@nocodeexperts.com</span>
            </a>
            <a href="tel:+1234567890" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-5 h-5" />
              <span>+1 (234) 567-890</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}