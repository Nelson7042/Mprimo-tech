import Header from "@/components/header"
import Footer from "@/components/footer"
import ServiceCard from "@/components/service-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, Cloud, Users, Lock, Zap, TrendingUp, Award, CheckCircle } from "lucide-react"

export default function Home() {
  const stats = [
    { label: "Years in Business", value: "15+" },
    { label: "Enterprise Clients", value: "500+" },
    { label: "Infrastructure Deployments", value: "1000+" },
    { label: "Team Professionals", value: "250+" },
  ]

  const services = [
    {
      title: "Managed IT Services",
      description: "Proactive monitoring, maintenance, and support for your entire IT infrastructure.",
      icon: <Zap className="h-6 w-6" />,
      href: "/services/managed-it",
    },
    {
      title: "Cybersecurity",
      description: "Advanced threat detection and comprehensive security solutions to protect your data.",
      icon: <Shield className="h-6 w-6" />,
      href: "/services/cybersecurity",
    },
    {
      title: "Cloud & Infrastructure",
      description: "Scalable cloud solutions and infrastructure management for modern enterprises.",
      icon: <Cloud className="h-6 w-6" />,
      href: "/services/cloud",
    },
    {
      title: "Digital Workplace",
      description: "Enable remote and hybrid work with secure, collaborative digital environments.",
      icon: <Users className="h-6 w-6" />,
      href: "/services/digital-workplace",
    },
    {
      title: "Network & Connectivity",
      description: "Reliable and high-performance networking solutions for seamless connectivity.",
      icon: <TrendingUp className="h-6 w-6" />,
      href: "/services/network",
    },
    {
      title: "Backup & Continuity",
      description: "Ensure business continuity with robust backup and disaster recovery solutions.",
      icon: <Lock className="h-6 w-6" />,
      href: "/services/backup",
    },
  ]

  const sectors = ["Financial Services", "Healthcare", "Manufacturing", "Retail", "Education", "Government"]

  const testimonials = [
    {
      name: "John Smith",
      company: "TechCorp Inc.",
      text: "MPrimo Tech transformed our IT infrastructure. Their proactive approach saved us countless hours.",
      avatar: "👨‍💼",
    },
    {
      name: "Sarah Johnson",
      company: "Global Finance Ltd.",
      text: "Outstanding cybersecurity expertise. They identified vulnerabilities we didn't even know existed.",
      avatar: "👩‍💼",
    },
    {
      name: "Michael Chen",
      company: "Innovation Labs",
      text: "Best IT partner we've worked with. Always available and truly understands our business needs.",
      avatar: "👨‍💻",
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 sm:py-32 bg-gradient-to-br from-white via-blue-50 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-6 inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                Enterprise IT Solutions
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance">
                Transform Your IT Infrastructure
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
                Trusted by 500+ enterprises for managed IT services, cybersecurity, cloud solutions, and B2B IT
                contracts. We empower your business with technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <Link href="/contact">Book Enterprise Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5 bg-transparent"
                >
                  <Link href="/services/managed-it">Explore Services</Link>
                </Button>
              </div>
            </div>

            {/* Hero Image Placeholder */}
            <div className="mt-16 rounded-lg overflow-hidden shadow-lg bg-secondary h-80 flex items-center justify-center">
              <div className="text-center">
                <Cloud className="h-16 w-16 text-primary/30 mx-auto mb-4" />
                <p className="text-muted-foreground">Enterprise Infrastructure Visualization</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <p className="text-sm opacity-90">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Core IT Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions tailored to meet the demands of modern enterprises.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.href} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* Key Solutions Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Complete Service Portfolio</h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              From infrastructure management to B2B enterprise contracts, we deliver comprehensive IT solutions.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Managed IT Services",
                "Cybersecurity Solutions",
                "Cloud & Infrastructure",
                "Digital Workplace",
                "Network & Connectivity",
                "Backup & Business Continuity",
                "Consultancy Services",
                "Professional Services",
                "B2B IT Contracts",
              ].map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition"
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* B2B IT Contracts Highlight */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <Award className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl font-bold mb-4">Enterprise B2B IT Contracts</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
              Formal IT service agreements with guaranteed SLAs, compliance standards, and dedicated account management
              for your enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link href="/services/b2b-contracts">View Contract Options</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="/contact">Book Enterprise Consultation</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Industries We Serve</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sectors.map((sector, index) => (
                <Link key={index} href={`/sectors/${sector.toLowerCase().replace(/ /g, "-")}`}>
                  <div className="p-8 rounded-lg border border-border bg-white text-center hover:shadow-lg hover:border-primary transition cursor-pointer group">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition">
                      {sector}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">What Our Clients Say</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="p-8 rounded-lg border border-border bg-secondary/50 hover:shadow-md transition"
                >
                  <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 bg-background border-t border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">Certifications & Partnerships</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {["ISO 27001", "SOC 2 Compliant", "GDPR Certified", "Microsoft Partner"].map((cert, index) => (
                <div key={index} className="text-center p-6 rounded-lg bg-white border border-border">
                  <Award className="h-8 w-8 text-accent mx-auto mb-3" />
                  <p className="font-semibold text-foreground">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-primary text-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your IT?</h2>
            <p className="text-lg opacity-90 mb-8">
              Let's discuss how MPrimo Tech can help you achieve your business goals through better IT infrastructure
              and services.
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Schedule Your Free Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
