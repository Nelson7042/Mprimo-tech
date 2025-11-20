import ServiceTemplate from "@/components/service-template"
import { Shield, Cloud, TrendingUp } from "lucide-react"

export default function DigitalWorkplacePage() {
  return (
    <ServiceTemplate
      title="Digital Workplace"
      subtitle="Enable remote and hybrid work with secure, collaborative digital environments"
      overview="The modern workforce is distributed and dynamic. Our Digital Workplace solutions enable secure, productive collaboration from anywhere. We provide unified communication platforms, secure file sharing, remote access, and collaboration tools integrated into a seamless experience."
      features={[
        "Unified Communication Platform",
        "Secure Remote Access & VPN",
        "Collaboration & File Sharing",
        "Mobile Device Management",
        "Identity & Access Management",
        "Employee Self-Service Portal",
        "Workplace Analytics & Insights",
        "Integration with Existing Systems",
      ]}
      benefits={[
        "Enable productive work from anywhere with secure, fast access",
        "Improve employee satisfaction through modern, intuitive tools",
        "Reduce IT support costs with self-service capabilities",
        "Enhance security without hindering productivity",
        "Track and optimize workplace utilization",
        "Accelerate onboarding with modern IT infrastructure",
      ]}
      relatedServices={[
        {
          title: "Cybersecurity",
          description: "Protect remote workforce.",
          icon: <Shield className="h-6 w-6" />,
          href: "/services/cybersecurity",
        },
        {
          title: "Cloud & Infrastructure",
          description: "Cloud-based workplace infrastructure.",
          icon: <Cloud className="h-6 w-6" />,
          href: "/services/cloud",
        },
        {
          title: "Network & Connectivity",
          description: "Optimize network connectivity.",
          icon: <TrendingUp className="h-6 w-6" />,
          href: "/services/network",
        },
      ]}
      testimonial={{
        text: "With MPrimo Tech's digital workplace solution, we transitioned to hybrid work seamlessly. Employees are more productive and IT management is much simpler.",
        name: "Lisa Anderson",
        company: "Global Services Corp",
      }}
      faqs={[
        {
          question: "What platforms do you support?",
          answer:
            "We support Microsoft Teams, Slack, Zoom, and other popular platforms. We integrate them into a cohesive digital workplace.",
        },
        {
          question: "How do you handle security for remote workers?",
          answer:
            "We use VPN, MFA, encryption, and device management to secure remote access. All data is encrypted in transit and at rest.",
        },
        {
          question: "Can you integrate with our existing systems?",
          answer: "Yes, we specialize in integrations with existing ERP, CRM, and other business systems.",
        },
        {
          question: "What about employee privacy?",
          answer:
            "We implement privacy-preserving analytics that monitor workplace utilization without invading personal privacy.",
        },
      ]}
    />
  )
}
