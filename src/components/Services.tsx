// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-21T16:50:08.626Z
// Section: services
// Category: services
// Template ID: services-c001
// Page: Services
// Component: Services

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Code2,
  Smartphone,
  Cloud,
  Palette,
  BarChart3,
  Shield,
  Rocket,
  Globe,
  ArrowRight
} from "lucide-react"

export default function NoCodeExpertsServices() {
  const services = [
    {
      id: "no-code-development",
      title: "No-Code Development",
      description: "Rapid application development with our intuitive no-code platform. Build custom solutions without writing a single line of code.",
      icon: Rocket,
      badge: "Featured",
      features: ["Drag-and-Drop Builder", "Automated Workflows", "Scalable Deployments"],
      link: "/services/no-code-development"
    },
    {
      id: "process-automation",
      title: "Process Automation",
      description: "Streamline your business operations and increase efficiency with our advanced automation tools.",
      icon: Zap,
      features: ["Customizable Workflows", "Integrations Galore", "Real-Time Reporting"],
      link: "/services/process-automation"
    },
    {
      id: "data-visualization",
      title: "Data Visualization",
      description: "Transform your data into actionable insights with our powerful data visualization solutions.",
      icon: BarChart3,
      badge: "New",
      features: ["Interactive Dashboards", "Custom Reporting", "AI-Powered Analytics"],
      link: "/services/data-visualization"
    },
    {
      id: "digital-transformation",
      title: "Digital Transformation",
      description: "Leverage the latest technologies to digitize your business and stay ahead of the competition.",
      icon: Globe,
      features: ["Cloud Migration", "IoT Integration", "Omnichannel Experiences"],
      link: "/services/digital-transformation"
    },
    {
      id: "custom-solutions",
      title: "Custom Solutions",
      description: "Tailored services to address your unique business challenges and achieve your goals.",
      icon: Code2,
      features: ["Bespoke Development", "Consultative Approach", "Ongoing Support"],
      link: "/services/custom-solutions"
    },
    {
      id: "training-workshops",
      title: "Training & Workshops",
      description: "Empower your team with our comprehensive training programs and hands-on workshops.",
      icon: Users,
      features: ["Customized Curriculum", "Expert Instructors", "Certification Programs"],
      link: "/services/training"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Unlock Your Business Potential with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Nocode Experts
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover our comprehensive suite of no-code solutions designed to transform your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Button
                    variant="ghost"
                    className="w-full group/btn justify-between hover:bg-primary/10"
                    asChild
                  >
                    <a href={service.link}>
                      <span>Learn More</span>
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your business with Nocode Experts?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline">
              Explore All Services
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}