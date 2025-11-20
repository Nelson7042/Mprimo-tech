import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowLeft } from "lucide-react"

// Sample case study data
const caseStudies: Record<string, any> = {
  "bank-infrastructure-modernization": {
    title: "Global Bank Infrastructure Modernization",
    company: "International Banking Group",
    industry: "Financial Services",
    overview:
      "A major international bank required modernization of its aging IT infrastructure to support growth and meet SOX compliance requirements.",
    challenge: `
      The bank's infrastructure was built on legacy systems running in aging data centers. This created several challenges:
      - High operational costs with inefficient resource utilization
      - Compliance risks with SOX requirements
      - Limited scalability for business growth
      - Security vulnerabilities in legacy systems
      - Inconsistent disaster recovery capabilities
    `,
    solution: `
      MPrimo Tech designed and implemented a comprehensive infrastructure modernization:
      - Migration to cloud infrastructure with multi-region redundancy
      - Implementation of advanced security controls
      - Automation of compliance monitoring
      - Modern disaster recovery and business continuity infrastructure
      - Staff training on new infrastructure and processes
    `,
    results: [
      "40% reduction in infrastructure costs",
      "99.99% uptime achievement (up from 98%)",
      "Zero security incidents or compliance violations",
      "Reduced time to deploy new applications",
      "Improved disaster recovery with RTO of 1 hour",
    ],
    testimonial:
      "MPrimo Tech transformed our infrastructure. They understood our compliance requirements and delivered a solution that meets regulatory demands while reducing costs. We now have the scalability to support future growth.",
    testimonialAuthor: "Chief Technology Officer, International Banking Group",
  },
  "healthcare-security-implementation": {
    title: "Healthcare Network Security Implementation",
    company: "Regional Medical Center",
    industry: "Healthcare",
    overview:
      "A multi-facility healthcare network needed comprehensive security implementation to achieve HIPAA compliance across all locations.",
    challenge: `
      The healthcare network faced significant security challenges:
      - HIPAA compliance requirements across multiple facilities
      - Patient data protection across diverse systems
      - Integration of medical devices and EHR systems
      - Staff training on security protocols
      - Regular security testing and audits
    `,
    solution: `
      We implemented a comprehensive security framework:
      - HIPAA-compliant network architecture
      - Encryption of all patient data at rest and in transit
      - Advanced threat detection and monitoring
      - Regular penetration testing
      - Staff security awareness training
      - Backup and disaster recovery systems
    `,
    results: [
      "100% HIPAA compliance achievement",
      "Zero patient data breaches in 18 months",
      "Reduced patient care interruptions",
      "Improved staff security awareness",
      "Successful external security audits",
    ],
    testimonial:
      "Patient care and data protection are our top priorities. MPrimo Tech delivered a security solution that protects patient data while enabling our clinical teams to provide excellent care.",
    testimonialAuthor: "Chief Medical Officer, Regional Medical Center",
  },
  "manufacturing-smart-factory": {
    title: "Manufacturing Smart Factory Deployment",
    company: "Advanced Manufacturing Inc.",
    industry: "Manufacturing",
    overview:
      "An advanced manufacturing facility needed to implement Industry 4.0 technologies including IIoT sensors, production monitoring, and supply chain integration.",
    challenge: `
      The manufacturing facility faced modernization challenges:
      - Integration of IIoT sensors and devices
      - Real-time production monitoring and analytics
      - Supply chain visibility and integration
      - Cybersecurity for production systems
      - Legacy system modernization
    `,
    solution: `
      We deployed a comprehensive Smart Factory infrastructure:
      - IIoT sensor network for production monitoring
      - Real-time analytics and dashboards
      - ERP and supply chain system integration
      - Cybersecurity for operational technology
      - Staff training on new systems
    `,
    results: [
      "25% increase in production efficiency",
      "Real-time supply chain visibility",
      "98% equipment uptime (up from 92%)",
      "40% reduction in material waste",
      "Zero security incidents in production systems",
    ],
    testimonial:
      "The smart factory implementation exceeded our expectations. We now have real-time visibility into our entire operation and can make data-driven decisions. The production efficiency gains were significant.",
    testimonialAuthor: "Plant Manager, Advanced Manufacturing Inc.",
  },
  "retail-omnichannel-platform": {
    title: "Retail Omnichannel Platform Launch",
    company: "Fashion Retail Group",
    industry: "Retail",
    overview:
      "A major fashion retailer needed to launch an omnichannel platform connecting physical stores, web, and mobile platforms.",
    challenge: `
      The retail group faced omnichannel challenges:
      - Connecting inventory across stores and channels
      - Unified customer experience across touchpoints
      - Real-time POS system reliability
      - Customer data integration
      - Mobile and web platform performance
    `,
    solution: `
      We built a comprehensive omnichannel infrastructure:
      - Cloud-based POS system with real-time inventory
      - Unified customer data platform
      - Web and mobile commerce platforms
      - Real-time inventory synchronization
      - Analytics and personalization engine
    `,
    results: [
      "60% improvement in inventory accuracy",
      "35% increase in mobile sales",
      "Seamless omnichannel customer experience",
      "50% reduction in checkout abandonment",
      "Improved customer satisfaction scores",
    ],
    testimonial:
      "The omnichannel platform transformed our business. Customers can now shop seamlessly across our channels, and our inventory is perfectly synchronized. The sales impact has been dramatic.",
    testimonialAuthor: "Chief Technology Officer, Fashion Retail Group",
  },
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug]

  if (!study) {
    return (
      <>
        <Header />
        <main>
          <section className="py-20 bg-background">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4">Case Study Not Found</h1>
              <p className="text-muted-foreground mb-8">The case study you're looking for doesn't exist.</p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-white">
                <Link href="/resources">Back to Resources</Link>
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        {/* Breadcrumb */}
        <section className="py-8 bg-background border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" className="text-primary hover:bg-primary/10">
              <Link href="/resources" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Resources
              </Link>
            </Button>
          </div>
        </section>

        {/* Case Study Header */}
        <section className="py-16 bg-primary text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center gap-2 text-white/80 text-sm">
              <span>{study.industry}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">{study.title}</h1>
            <p className="text-lg opacity-90">{study.company}</p>
          </div>
        </section>

        {/* Overview */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{study.overview}</p>
          </div>
        </section>

        {/* Challenge */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">The Challenge</h2>
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{study.challenge}</p>
          </div>
        </section>

        {/* Solution */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Solution</h2>
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{study.solution}</p>
          </div>
        </section>

        {/* Results */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-8">Results</h2>
            <div className="space-y-4">
              {study.results.map((result: string, index: number) => (
                <div key={index} className="flex gap-3 p-4 rounded-lg bg-secondary/50">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-medium">{result}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 bg-primary text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
              <p className="text-xl mb-6 italic">"{study.testimonial}"</p>
              <p className="font-semibold text-lg">{study.testimonialAuthor}</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to achieve similar results?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help your organization achieve its IT goals.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
              <Link href="/contact">Schedule Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
