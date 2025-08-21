// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-21T16:50:09.524Z
// Section: page-header
// Category: page-header
// Template ID: page-header-l001
// Page: Blog
// Component: PageHeaderBlog

import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"

export default function BlogPageHeader() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" }
  ]

  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-12 sm:py-16 lg:py-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Nocode Experts Blog
          </h1>
          <div className="mt-4 text-muted-foreground flex items-center space-x-2">
            {breadcrumbs.map((breadcrumb, index) => (
              <div key={index} className="flex items-center">
                <Link href={breadcrumb.href} className="hover:text-primary transition-colors">
                  {breadcrumb.label}
                </Link>
                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="size-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}