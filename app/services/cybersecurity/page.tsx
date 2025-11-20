import ServiceTemplate from "@/components/service-template"
import { Zap, Cloud, TrendingUp } from "lucide-react"

export default function CybersecurityPage() {
  return (
    <ServiceTemplate
      title="Cybersecurity"
      subtitle="Advanced threat detection and comprehensive security solutions"
      overview="In today's threat landscape, cybersecurity is non-negotiable. Our comprehensive security solutions protect your data, systems, and reputation. We employ advanced threat detection, penetration testing, employee training, and incident response to create multiple layers of defense. Your security is our priority."
      features={[
        "Advanced Threat Detection & Response",
        "Penetration Testing & Vulnerability Assessments",
        "Firewall & Intrusion Prevention",
        "Data Encryption & DLP Solutions",
        "Security Awareness Training",
        "Compliance Management (GDPR, HIPAA, PCI-DSS)",
        "Incident Response Planning & Recovery",
        "Security Auditing & Monitoring",
      ]}
      benefits={[
        "Reduce breach risk by 90% with multi-layered defense mechanisms",
        "Achieve regulatory compliance and avoid costly fines",
        "Protect customer data and maintain brand reputation",
        "Minimize breach impact with rapid incident response protocols",
        "Transform security into a competitive advantage",
        "Reduce mean time to detect (MTTD) threats from days to minutes",
      ]}
      relatedServices={[
        {
          title: "Managed IT Services",
          description: "Comprehensive IT monitoring and support.",
          icon: <Zap className="h-6 w-6" />,
          href: "/services/managed-it",
        },
        {
          title: "Cloud & Infrastructure",
          description: "Secure cloud solutions.",
          icon: <Cloud className="h-6 w-6" />,
          href: "/services/cloud",
        },
        {
          title: "Network & Connectivity",
          description: "Secure network infrastructure.",
          icon: <TrendingUp className="h-6 w-6" />,
          href: "/services/network",
        },
      ]}
      testimonial={{
        text: "MPrimo Tech identified critical vulnerabilities in our security infrastructure. Their recommendations have significantly improved our security posture. We now sleep better at night.",
        name: "Jennifer Martinez",
        company: "Financial Services Ltd.",
      }}
      faqs={[
        {
          question: "How often should we perform penetration testing?",
          answer:
            "We recommend quarterly penetration tests for most organizations, with additional testing after major system changes. Regulated industries may require more frequent testing.",
        },
        {
          question: "What compliance standards do you cover?",
          answer:
            "We specialize in GDPR, HIPAA, PCI-DSS, SOC 2, ISO 27001, and industry-specific standards. We can map your current state to compliance requirements.",
        },
        {
          question: "How do you handle incident response?",
          answer:
            "We provide 24/7 incident response with a dedicated team. Our average response time is under 1 hour for critical incidents. We handle containment, investigation, and recovery.",
        },
        {
          question: "Do you provide security training?",
          answer:
            "Yes, we offer comprehensive security awareness training tailored to your organization. We also run simulated phishing campaigns to test employee readiness.",
        },
      ]}
    />
  )
}
