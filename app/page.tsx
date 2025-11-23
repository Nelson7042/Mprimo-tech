import Header from "@/components/header";
import Footer from "@/components/footer";
import ServiceCard from "@/components/service-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Shield,
  Cloud,
  Users,
  Lock,
  Zap,
  TrendingUp,
  Award,
  CheckCircle,
} from "lucide-react";

export default function Home() {
  const stats = [
    // { label: "Years in Business", value: "15+" },
    { label: "Enterprise Clients", value: "10+" },
    { label: "Infrastructure Deployments", value: "10+" },
    { label: "Team Professionals", value: "20+" },
  ];

  const services = [
    {
      title: "Managed IT Services",
      description:
        "Proactive monitoring, maintenance, and support for your entire IT infrastructure.",
      icon: <Zap className="h-6 w-6" />,
      href: "/services/managed-it",
    },
    {
      title: "Cybersecurity",
      description:
        "Advanced threat detection and comprehensive security solutions to protect your data.",
      icon: <Shield className="h-6 w-6" />,
      href: "/services/cybersecurity",
    },
    {
      title: "Cloud & Infrastructure",
      description:
        "Scalable cloud solutions and infrastructure management for modern enterprises.",
      icon: <Cloud className="h-6 w-6" />,
      href: "/services/cloud",
    },
    {
      title: "Digital Workplace",
      description:
        "Enable remote and hybrid work with secure, collaborative digital environments.",
      icon: <Users className="h-6 w-6" />,
      href: "/services/digital-workplace",
    },
    {
      title: "Network & Connectivity",
      description:
        "Reliable and high-performance networking solutions for seamless connectivity.",
      icon: <TrendingUp className="h-6 w-6" />,
      href: "/services/network",
    },
    {
      title: "Backup & Continuity",
      description:
        "Ensure business continuity with robust backup and disaster recovery solutions.",
      icon: <Lock className="h-6 w-6" />,
      href: "/services/backup",
    },
  ];

  const sectors = [
    "Financial Services",
    "Healthcare",
    "Manufacturing",
    "Retail",
    "Education",
    "Government",
    "Remote & Desktop Support",
    "Rollouts & Refresh",
    "Hands & Eyes Services",
  ];

  const testimonials = [
    {
      name: "John Smith",
      company: "TechCorp Inc.",
      text: "MPrimo Tech transformed our IT infrastructure. Their proactive approach saved us countless hours.",
      avatar: "",
    },
    {
      name: "Sarah Johnson",
      company: "Global Finance Ltd.",
      text: "Outstanding cybersecurity expertise. They identified vulnerabilities we didn't even know existed.",
      avatar: "",
    },
    {
      name: "Michael Chen",
      company: "Innovation Labs",
      text: "Best IT partner we've worked with. Always available and truly understands our business needs.",
      avatar: "",
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-12 sm:py-20 lg:py-32 bg-gradient-to-br from-white via-blue-50 to-white">
          <img
            src="./assets/bg-1.jpg"
            alt=""
            className="w-full object-cover absolute top-0 left-0 right-0 opacity-40 h-full z-0 "
          />
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 z-10 relative">
            <div className="text-center">
              <div className="mb-4 sm:mb-6 inline-block px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/5 text-primary text-xs sm:text-sm font-semibold">
                Enterprise IT Solutions
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance z-20">
                Transform Your IT Infrastructure
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 text-balance max-w-2xl mx-auto px-2">
                Trusted by 20+ enterprises for managed IT services,
                cybersecurity, cloud solutions, and B2B IT contracts. We empower
                your business with technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                >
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
            <div className="mt-8 sm:mt-12 lg:mt-16 rounded-lg overflow-hidden shadow-lg bg-secondary h-48 sm:h-64 lg:h-80 flex items-center justify-center">
              <img
                src="./assets/enterprise.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8 sm:py-12 lg:py-16 bg-primary text-white">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">
                    {stat.value}
                  </div>
                  <p className="text-xs sm:text-sm opacity-90">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section className="py-12 sm:py-16 lg:py-20 bg-background">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Core IT Services
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
                Comprehensive solutions tailored to meet the demands of modern
                enterprises.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {services.map((service) => (
                <ServiceCard key={service.href} {...service} />
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-primary/10 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
          </div>

          <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <div className="inline-block mb-3 sm:mb-4">
                <span className="px-3 py-1 sm:px-4 rounded-full text-xs sm:text-sm font-semibold">
                  Our Services
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-center">
                Complete Service Portfolio
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-12 px-2">
                From infrastructure management to B2B enterprise contracts, we
                deliver comprehensive IT solutions.
              </p>
            </div>

            {/* Marquee Container */}
            <div className="relative">
              {/* First Row - Scroll Right */}
              <div className="overflow-hidden mb-4 sm:mb-6">
                <div className="flex animate-marquee-right">
                  {[...Array(2)].map((_, setIndex) => (
                    <div key={setIndex} className="flex shrink-0">
                      {[
                        { name: "Managed IT Services", icon: "🖥️" },
                        { name: "Cybersecurity Solutions", icon: "🔒" },
                        { name: "Cloud & Infrastructure", icon: "☁️" },
                        { name: "Digital Workplace", icon: "💼" },
                        { name: "Network & Connectivity", icon: "🌐" },
                      ].map((service, index) => (
                        <div
                          key={`${setIndex}-${index}`}
                          className="group relative flex items-center gap-2 sm:gap-4 px-3 py-2 sm:px-4 sm:py-3 lg:px-6 lg:py-4 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 mx-2 sm:mx-3 min-w-[280px] sm:min-w-[320px] lg:min-w-[350px]"
                        >
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          <div className="relative z-10 flex items-center gap-2 sm:gap-4 w-full">
                            <div className="flex-grow">
                              <span className="text-foreground font-semibold text-sm sm:text-base">
                                {service.name}
                              </span>
                            </div>
                            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Second Row - Scroll Left */}
              <div className="overflow-hidden">
                <div className="flex animate-marquee-left">
                  {[...Array(2)].map((_, setIndex) => (
                    <div key={setIndex} className="flex shrink-0">
                      {[
                        { name: "Backup & Business Continuity", icon: "💾" },
                        { name: "Consultancy Services", icon: "💡" },
                        { name: "Professional Services", icon: "⚙️" },
                        { name: "B2B IT Contracts", icon: "🤝" },
                      ].map((service, index) => (
                        <div
                          key={`${setIndex}-${index}`}
                          className="group relative flex items-center gap-2 sm:gap-4 px-3 py-2 sm:px-4 sm:py-3 lg:px-6 lg:py-4 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 mx-2 sm:mx-3 min-w-[280px] sm:min-w-[320px] lg:min-w-[350px]"
                        >
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          <div className="relative z-10 flex items-center gap-2 sm:gap-4 w-full">
                            <div className="flex-grow">
                              <span className="text-foreground font-semibold text-sm sm:text-base">
                                {service.name}
                              </span>
                            </div>
                            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B2B IT Contracts Highlight */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Enterprise B2B IT Contracts
            </h2>
            <p className="text-sm sm:text-base lg:text-lg opacity-90 max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
              Formal IT service agreements with guaranteed SLAs, compliance
              standards, and dedicated account management for your enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Link href="/services/b2b-contracts">
                  View Contract Options
                </Link>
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
        <section className="py-12 sm:py-16 lg:py-20 bg-background">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8 sm:mb-10 lg:mb-12 text-center">
              Industries We Serve
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {sectors.map((sector, index) => (
                <Link
                  key={index}
                  href={`/sectors/${sector.toLowerCase().replace(/ /g, "-")}`}
                >
                  <div className="p-4 sm:p-6 lg:p-8 rounded-lg border border-border bg-white text-center hover:shadow-lg hover:border-primary transition cursor-pointer group">
                    <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition">
                      {sector}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        {/* <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8 sm:mb-10 lg:mb-12 text-center">
              What Our Clients Say
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="p-4 sm:p-6 lg:p-8 rounded-lg border border-border bg-secondary/50 hover:shadow-md transition"
                >
                  <p className="text-sm sm:text-base text-foreground mb-4 sm:mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl sm:text-3xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Final CTA */}
        <section className="py-12 sm:py-16 lg:py-20 bg-primary text-white">
          <div className="mx-auto max-w-3xl px-3 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Ready to Transform Your IT?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg opacity-90 mb-6 sm:mb-8 px-2">
              Let's discuss how MPrimo Tech can help you achieve your business
              goals through better IT infrastructure and services.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href="/contact">Schedule Your Free Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
