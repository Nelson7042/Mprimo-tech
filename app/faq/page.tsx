import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FAQPage() {
  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What makes MPrimo Tech different from other IT service providers?",
          a: "We combine deep technical expertise with a genuine focus on your business outcomes. Our consultancy approach means we don't just provide services—we partner with you to drive IT strategy aligned with your goals. With 15 years of experience and 500+ enterprise clients, we bring industry-leading expertise.",
        },
        {
          q: "What size companies do you work with?",
          a: "We primarily serve mid-market to enterprise organizations with 200+ employees. However, we're flexible and can adapt our services to different organization sizes depending on requirements.",
        },
        {
          q: "How quickly can you onboard us?",
          a: "Typical onboarding takes 2-4 weeks depending on environment complexity. We work to minimize disruption with careful planning and phased implementation. Emergency situations are handled expeditiously.",
        },
      ],
    },
    {
      category: "Services",
      questions: [
        {
          q: "Do you offer 24/7 support?",
          a: "Yes, all managed IT service plans include 24/7 support for critical issues. Standard support hours are 8am-6pm PT for non-critical issues, with 24/7 escalation for emergencies.",
        },
        {
          q: "Can we combine multiple services?",
          a: "Absolutely. Most clients use a combination of services. We recommend starting with an assessment to understand your complete needs and recommend the optimal service mix.",
        },
        {
          q: "What about hybrid cloud environments?",
          a: "We specialize in hybrid and multi-cloud environments. We can manage infrastructure across AWS, Azure, GCP, and on-premises systems seamlessly.",
        },
      ],
    },
    {
      category: "B2B IT Contracts",
      questions: [
        {
          q: "What is included in a B2B IT Contract?",
          a: "B2B contracts include Master Service Agreement (MSA), Statement of Work (SOW), SLA guarantees, compliance standards, dedicated account manager, and formal performance metrics with service credits if we don't meet commitments.",
        },
        {
          q: "What SLAs do you offer?",
          a: "We offer tiered SLAs: Standard (99.0% uptime), Professional (99.5%), and Enterprise (99.95%). Response times range from 4 hours for critical issues to 48 hours for low-priority.",
        },
        {
          q: "What compliance standards are supported?",
          a: "We support GDPR, HIPAA, PCI-DSS, SOC 2, ISO 27001, NIST, and other standards. Compliance is built into all B2B contracts.",
        },
      ],
    },
    {
      category: "Pricing",
      questions: [
        {
          q: "How is pricing structured?",
          a: "Pricing is customized based on user count, device count, service scope, and SLA tier. We provide detailed proposals with transparent pricing. Volume discounts are available for multi-year commitments.",
        },
        {
          q: "Do you offer fixed-price contracts?",
          a: "Yes, we offer both fixed-price and time-and-materials engagement models. Fixed-price is common for defined projects; managed services typically use fixed monthly pricing.",
        },
        {
          q: "What are typical cost savings?",
          a: "Clients typically see 30-50% cost reductions through infrastructure optimization, eliminating redundant systems, and leveraging automation. Actual savings depend on your current environment.",
        },
      ],
    },
    {
      category: "Security & Compliance",
      questions: [
        {
          q: "How do you ensure data security?",
          a: "We implement multi-layered security including encryption, access controls, threat detection, regular audits, and compliance monitoring. All data is encrypted at rest and in transit.",
        },
        {
          q: "What about disaster recovery?",
          a: "All managed IT plans include backup and disaster recovery. We provide RTO (Recovery Time Objective) of 1-4 hours depending on plan, with regular testing to ensure readiness.",
        },
        {
          q: "How often do you perform security audits?",
          a: "We perform continuous monitoring with quarterly formal assessments. Penetration testing is available annually or more frequently for high-security environments.",
        },
      ],
    },
    {
      category: "Technical",
      questions: [
        {
          q: "What technologies do you support?",
          a: "We support all major platforms: Windows, Linux, macOS, AWS, Azure, GCP, VMware, Hyper-V, and hundreds of business applications. If we don't support something, we quickly become expert.",
        },
        {
          q: "Can you migrate from another provider?",
          a: "Yes, we specialize in migrations. We work to make transitions seamless with detailed planning, parallel running when needed, and careful cutover procedures.",
        },
        {
          q: "Do you help with vendor management?",
          a: "Yes, we help evaluate vendors, negotiate contracts, manage relationships, and ensure vendor SLAs are met. We serve as your single point of contact.",
        },
      ],
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Find answers to common questions about our services, pricing, and partnership approach.
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {faqs.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-16">
                <h2 className="text-2xl font-bold text-foreground mb-8">{section.category}</h2>
                <div className="space-y-4">
                  {section.questions.map((faq, qIndex) => (
                    <details
                      key={qIndex}
                      className="group border border-border rounded-lg p-4 hover:border-primary hover:shadow-md transition cursor-pointer"
                    >
                      <summary className="flex justify-between items-start font-semibold text-foreground">
                        <span className="text-left pr-4">{faq.q}</span>
                        <span className="flex-shrink-0 group-open:rotate-180 transition ml-2">▼</span>
                      </summary>
                      <p className="mt-4 text-muted-foreground leading-relaxed hidden group-open:block">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Help */}
        <section className="py-16 bg-white border-t border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-lg bg-secondary/30 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-foreground mb-3">Didn't find your answer?</h3>
                <p className="text-muted-foreground mb-6">
                  Our support team is ready to help with any additional questions.
                </p>
                <Button asChild className="bg-primary hover:bg-primary/90 text-white">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
              <div className="text-center p-8 rounded-lg bg-secondary/30 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-foreground mb-3">Ready to discuss your needs?</h3>
                <p className="text-muted-foreground mb-6">Schedule a free consultation with our IT experts.</p>
                <Button asChild className="bg-primary hover:bg-primary/90 text-white">
                  <Link href="/contact">Book Consultation</Link>
                </Button>
              </div>
              <div className="text-center p-8 rounded-lg bg-secondary/30 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-foreground mb-3">Learn More</h3>
                <p className="text-muted-foreground mb-6">Browse our resources, case studies, and blog for insights.</p>
                <Button asChild className="bg-primary hover:bg-primary/90 text-white">
                  <Link href="/resources">Explore Resources</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
            <p className="text-lg opacity-90 mb-8">
              Let's discuss how MPrimo Tech can help transform your IT infrastructure.
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Get Started Today</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
