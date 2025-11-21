import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Award, Users, Zap, Target } from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      name: "Robert Wilson",
      role: "Chief Executive Officer",
      bio: "Former CTO at Fortune 500 tech company with 20 years in IT leadership.",
      icon: "👨💼",
    },
    {
      name: "Jennifer Martinez",
      role: "Chief Technology Officer",
      bio: "Cloud architect specializing in enterprise infrastructure and security.",
      icon: "👩💼",
    },
    {
      name: "Michael Chen",
      role: "VP of Cybersecurity",
      bio: "Cybersecurity expert with CISM and CISSP certifications.",
      icon: "👨💻",
    },
    {
      name: "Sarah Johnson",
      role: "VP of Client Services",
      bio: "Customer success leader focused on long-term client relationships.",
      icon: "👩💼",
    },
  ];

  const values = [
    {
      icon: <Target className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: "Client-Centric",
      description:
        "Your success is our success. We focus on understanding your business goals.",
    },
    {
      icon: <Zap className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: "Innovation",
      description:
        "We stay ahead of technology trends and bring cutting-edge solutions.",
    },
    {
      icon: <Award className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: "Excellence",
      description:
        "We maintain highest standards of quality and professionalism.",
    },
    {
      icon: <Users className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: "Partnership",
      description: "We work as an extension of your team, not just a vendor.",
    },
  ];

  const timeline = [
    { year: "2010", event: "Founded MPrimo Tech" },
    { year: "2013", event: "Expanded to 50+ employees" },
    { year: "2016", event: "Achieved ISO 27001 certification" },
    { year: "2018", event: "Opened second office" },
    { year: "2021", event: "Reached 250+ team members" },
    { year: "2024", event: "Serving 500+ enterprise clients" },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              About MPrimo Tech
            </h1>
            <p className="text-base sm:text-lg lg:text-xl opacity-90 max-w-3xl px-2">
            Delivering World Class Enterprise IT Solutions with Unmatched Expertise.
            </p>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-8 sm:py-12 lg:py-16 bg-white">
          <div className="mx-auto max-w-4xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
              Our Story
            </h2>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                MPrimo Tech was founded with a simple mission: to empower
                organizations with reliable, innovative IT solutions. What began
                as a small consulting practice has grown into a trusted
                technology partner supporting businesses across multiple
                industries worldwide.
              </p>
              <p>
                Over the years, we’ve learned that successful IT goes beyond
                tools and systems it requires truly understanding each client’s
                goals, aligning technology with their ambitions, and delivering
                consistent, dependable support.
              </p>
              <p>
                Today, we operate with a large, highly experienced team of
                engineers and technology specialists located across the United
                States, the United Kingdom, Africa, Europe, Asia, and other
                regions. Our global experts are always within reach MPrimo Tech
                is just a click and a call away, ready to provide support
                whenever our clients need it.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-8 sm:py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <div className="p-4 sm:p-6 lg:p-8 rounded-lg bg-white border border-border">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  To empower enterprises with reliable, innovative IT solutions
                  that drive business transformation and growth. We partner with
                  our clients to understand their unique challenges and deliver
                  technology that works.
                </p>
              </div>
              <div className="p-4 sm:p-6 lg:p-8 rounded-lg bg-white border border-border">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  To be the most trusted IT partner for enterprises seeking to
                  leverage technology as a competitive advantage. We envision a
                  future where IT is seamless, secure, and strategic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-8 sm:py-12 lg:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-10 lg:mb-12">
              Our Core Values
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center p-4 sm:p-6 rounded-lg bg-secondary/30 hover:shadow-lg transition"
                >
                  <div className="text-primary mb-3 sm:mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 sm:mb-3">
                    {value.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        {/* <section className="py-8 sm:py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-10 lg:mb-12">
              Leadership Team
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="text-center p-4 sm:p-6 rounded-lg bg-white border border-border hover:shadow-lg transition"
                >
                  <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3">
                    {member.icon}
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-3">
                    {member.role}
                  </p>
                  <p className="text-xs text-muted-foreground">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Timeline */}
        {/* <section className="py-8 sm:py-12 lg:py-16 bg-white">
          <div className="mx-auto max-w-4xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-10 lg:mb-12">Our Journey</h2>
            <div className="space-y-6 sm:space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary text-white text-xs sm:text-sm font-bold">
                      {item.year}
                    </div>
                  </div>
                  <div className="pt-1 sm:pt-2">
                    <p className="text-sm sm:text-base text-foreground font-semibold">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Certifications */}
        {/* <section className="py-8 sm:py-12 lg:py-16 bg-background border-y border-border">
          <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-10 lg:mb-12">Certifications & Accreditations</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {["ISO 27001", "SOC 2 Type II", "GDPR Compliant", "Microsoft Gold Partner"].map((cert, index) => (
                <div key={index} className="text-center p-4 sm:p-6 rounded-lg bg-white border border-border">
                  <Award className="h-6 w-6 sm:h-8 sm:w-8 text-primary mx-auto mb-2 sm:mb-3" />
                  <p className="text-sm sm:text-base font-semibold text-foreground">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* CTA */}
        <section className="py-8 sm:py-12 lg:py-16 bg-primary text-white">
          <div className="mx-auto max-w-3xl px-3 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              Join Our Growing Client Base
            </h2>
            <p className="text-sm sm:text-base lg:text-lg opacity-90 mb-6 sm:mb-8 px-2">
              Experience the difference of working with a trusted, experienced
              IT partner.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href="/contact">Start Your Journey</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
