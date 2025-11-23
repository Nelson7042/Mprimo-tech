import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  CheckCircle,
  Award,
  TrendingUp,
  FileText,
  Clock,
  Shield,
  DollarSign,
  Users,
} from "lucide-react";

export default function B2BContractsPage() {
  const contractFeatures = [
    {
      icon: <FileText className="h-6 w-6 md:h-8 md:w-8" />,
      title: "Master Services Agreement (MSA)",
      description:
        "Comprehensive legal framework defining terms, conditions, and service standards.",
    },
    {
      icon: <FileText className="h-6 w-6 md:h-8 md:w-8" />,
      title: "Statement of Work (SOW)",
      description:
        "Detailed scope of services, deliverables, and project timelines.",
    },
    {
      icon: <Award className="h-6 w-6 md:h-8 md:w-8" />,
      title: "SLA Guarantees",
      description:
        "99.5% uptime guarantee, 4-hour response time for critical issues.",
    },
    {
      icon: <Shield className="h-6 w-6 md:h-8 md:w-8" />,
      title: "Compliance Standards",
      description:
        "GDPR, HIPAA, PCI-DSS, SOC 2, ISO 27001 compliance included.",
    },
    {
      icon: <Users className="h-6 w-6 md:h-8 md:w-8" />,
      title: "Dedicated Account Manager",
      description:
        "Single point of contact for all your IT service needs and concerns.",
    },
    {
      icon: <Clock className="h-6 w-6 md:h-8 md:w-8" />,
      title: "Flexible Term Options",
      description:
        "Choose 12, 24, or 36-month agreements tailored to your needs.",
    },
  ];

  const contractTiers = [
    {
      name: "Essentials",
      description: "Perfect for small to mid-sized businesses",
      price: "Custom",
      features: [
        "MSA & SOW Documentation",
        "Standard SLAs (99.0% uptime)",
        "Business hours support (8-5)",
        "Quarterly business reviews",
        "Single service focus",
      ],
    },
    {
      name: "Professional",
      description: "For growing enterprises",
      price: "Custom",
      features: [
        "Everything in Essentials, plus:",
        "Enhanced SLAs (99.5% uptime)",
        "24/7 Support",
        "Dedicated account manager",
        "Multi-service bundling",
        "Monthly business reviews",
      ],
      featured: true,
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: "Custom",
      features: [
        "Everything in Professional, plus:",
        "Premium SLAs (99.95% uptime)",
        "Executive escalation path",
        "Custom compliance requirements",
        "Capacity planning & optimization",
        "Quarterly strategic reviews",
      ],
    },
  ];

  const benefits = [
    "Legal protection with formal agreements and defined responsibilities",
    "Predictable IT budget with fixed monthly costs",
    "Guaranteed performance levels with SLA-backed commitments",
    "Compliance assurance with built-in standards",
    "Dedicated support team focused on your success",
    "Scalability to grow with your business",
    "Enterprise-grade support without enterprise overhead",
    "Priority access to resources and expertise",
  ];

  const complianceStandards = [
    "GDPR - General Data Protection Regulation",
    "HIPAA - Healthcare Compliance",
    "PCI-DSS - Payment Card Security",
    "SOC 2 - Service Organization Control",
    "ISO 27001 - Information Security",
    "NIST Cybersecurity Framework",
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Award className="h-16 w-16 mb-6 opacity-90" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              B2B IT Contracts
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mb-8">
              Enterprise-grade IT services with formal agreements, guaranteed
              SLAs, and dedicated support. Transform your IT into a reliable
              business asset.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-6">
              What Are B2B IT Contracts?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              B2B IT Contracts formalize the relationship between your
              organization and MPrimo Tech. Unlike ad-hoc IT support, formal
              contracts provide legal protection, guaranteed performance levels,
              and a structured framework for delivering enterprise-grade IT
              services.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our contracts include Master Service Agreements (MSA), detailed
              Statements of Work (SOW), Service Level Agreements (SLAs),
              compliance certifications, and dedicated account management. This
              ensures your IT services are reliable, secure, and aligned with
              your business objectives.
            </p>
          </div>
        </section>

        {/* Key Features Grid */}
        <section id="features" className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground text-center mb-12">
              Contract Inclusions
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contractFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="p-6 rounded-lg bg-white border border-border hover:shadow-lg transition"
                >
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Benefits */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-12">
              Business Benefits
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition"
                >
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contract Tiers */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground text-center mb-4">
              Contract Tiers
            </h2>
            <p className="text-base md:text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              Choose the contract tier that best matches your enterprise needs.
              All pricing is customized based on scope and requirements.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {contractTiers.map((tier, index) => (
                <div
                  key={index}
                  className={`rounded-lg border transition overflow-hidden ${
                    tier.featured
                      ? "border-primary bg-primary/5 shadow-lg md:scale-105"
                      : "border-border bg-white hover:shadow-lg"
                  }`}
                >
                  {tier.featured && (
                    <div className="bg-primary text-white py-2 px-4 text-center text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {tier.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {tier.description}
                    </p>
                    <div className="text-xl md:text-3xl font-bold text-primary mb-6">
                      {tier.price}
                    </div>
                    <ul className="space-y-3 mb-6">
                      {tier.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-start gap-2 text-sm text-foreground"
                        >
                          <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className={`w-full ${
                        tier.featured
                          ? "bg-primary hover:bg-primary/90 text-white"
                          : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                      }`}
                    >
                      <Link href="/contact">Get Started</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MSA & SOW Explanation */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-8">
              Contract Documents
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Master Services Agreement (MSA)
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  The MSA is the foundational legal document that outlines the
                  relationship between MPrimo Tech and your organization. It
                  defines:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li>- Responsibilities and obligations of both parties</li>
                  <li>- Service delivery standards and expectations</li>
                  <li>- Payment terms and invoicing procedures</li>
                  <li>- Confidentiality and data protection clauses</li>
                  <li>- Intellectual property rights</li>
                  <li>- Dispute resolution procedures</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Statement of Work (SOW)
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  The SOW is a detailed annex to the MSA that specifically
                  describes the services to be delivered. It includes:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li>- Specific IT services included in the contract</li>
                  <li>- Service scope and exclusions</li>
                  <li>- Performance metrics and KPIs</li>
                  <li>- Implementation timeline and milestones</li>
                  <li>- Support hours and escalation procedures</li>
                  <li>- Monthly/annual deliverables and reporting</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SLA Details */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
              <Award className="h-8 w-8 text-primary" />
              Service Level Agreements (SLAs)
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our SLAs guarantee specific performance levels. If an SLA is not
              met, we provide service credits and immediately initiate
              corrective actions. SLA failures are taken seriously they are
              escalated, reviewed, and used to drive continuous improvement
              across our services.
            </p>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white border border-border">
                <h4 className="font-bold text-foreground mb-2">
                  Uptime Guarantees
                </h4>
                <p className="text-muted-foreground">
                  Standard: 99.0% | Professional: 99.5% | Enterprise: 99.95%
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-border">
                <h4 className="font-bold text-foreground mb-2">
                  Response Times
                </h4>
                <p className="text-muted-foreground">
                  Critical: 4 hours | High: 8 hours | Medium: 24 hours
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-border">
                <h4 className="font-bold text-foreground mb-2">
                  Resolution Targets
                </h4>
                <p className="text-muted-foreground">
                  Critical: 12 hours | High: 2 days | Medium: 3 days
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
              {/* <Shield className="h-8 w-8 text-primary" /> */}
              Compliance & Certifications
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              All B2B IT contracts include compliance with applicable standards
              and regulations:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {complianceStandards.map((standard, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50"
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">
                    {standard}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Multi-site Support */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-6">
              Enterprise Support Features
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg bg-white border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Multi-Site Support
                </h3>
                <p className="text-muted-foreground">
                  Single contract covering multiple office locations with
                  coordinated support and unified management.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Multi-User Environment
                </h3>
                <p className="text-muted-foreground">
                  Support for entire user base including workstations, laptops,
                  mobile devices, and remote workers.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Dedicated Account Manager
                </h3>
                <p className="text-muted-foreground">
                  Single point of contact who understands your business, manages
                  your contract, and drives continuous improvement.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Flexible Contract Terms
                </h3>
                <p className="text-muted-foreground">
                  Choose 12, 24, or 36-month agreements with annual price
                  adjustments or fixed pricing options.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Pricing */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-2">
              {/* <DollarSign className="h-8 w-8 text-primary" /> */}
              Enterprise Pricing Model
            </h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our pricing is transparent and customized based on your specific
                needs:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 p-4 rounded-lg bg-secondary/50">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    User/Device Count: Pricing scales with number of users and
                    devices
                  </span>
                </div>
                <div className="flex gap-3 p-4 rounded-lg bg-secondary/50">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Service Scope: Choose from a la carte services or bundled
                    packages
                  </span>
                </div>
                <div className="flex gap-3 p-4 rounded-lg bg-secondary/50">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    SLA Tier: Premium SLAs command higher pricing for guaranteed
                    performance
                  </span>
                </div>
                <div className="flex gap-3 p-4 rounded-lg bg-secondary/50">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Volume Discounts: Multi-year commitments and larger
                    deployments receive favorable pricing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl md:text-3xl font-bold text-foreground mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Can we customize a B2B IT Contract to match our specific needs?",
                  a: "Absolutely. We work with you to define the exact scope, services, SLAs, and terms that match your requirements.",
                },
                {
                  q: "What happens if you don't meet the SLA?",
                  a: "We provide service credits and work immediately to address the issue. SLA failures are taken seriously and drive continuous improvement.",
                },
                {
                  q: "Can we scale services up or down during the contract?",
                  a: "Yes. We review capacity needs quarterly and can adjust service levels and user counts as your business evolves.",
                },
                {
                  q: "Is early termination possible?",
                  a: "Standard contracts have specified terms, but we're flexible. Discuss your situation, and we'll find a workable solution.",
                },
                {
                  q: "How often do you review the contract?",
                  a: "We conduct quarterly business reviews and annual comprehensive reviews to ensure alignment with your business goals.",
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border border-border rounded-lg p-4 hover:border-primary transition"
                >
                  <summary className="flex justify-between items-center font-semibold text-foreground cursor-pointer">
                    {item.q}
                    <span className="group-open:rotate-180 transition">▼</span>
                  </summary>
                  <p className="mt-4 text-muted-foreground hidden group-open:block">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-primary text-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Formalize Your IT Services?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Let's discuss a B2B IT Contract tailored to your enterprise needs
              and business objectives.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href="/contact">Request Enterprise Consultation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
