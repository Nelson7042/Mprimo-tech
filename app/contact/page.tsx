"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    b2bContract: false,
  })

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We will contact you shortly.")
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      message: "",
      b2bContract: false,
    })
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              We're here to help. Contact our team to discuss your IT needs and how we can support your business.
            </p>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="p-6 rounded-lg bg-white border border-border text-center hover:shadow-lg transition">
                <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <a href="mailto:info@mprimotech.com" className="text-primary hover:underline">
                  info@mprimotech.com
                </a>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border text-center hover:shadow-lg transition">
                <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">Phone</h3>
                <a href="tel:+12345678900" className="text-primary hover:underline">
                  +1 (234) 567-8900
                </a>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border text-center hover:shadow-lg transition">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">Office</h3>
                <p className="text-sm text-muted-foreground">123 Tech Street, Silicon Valley, CA 94025</p>
              </div>
              <div className="p-6 rounded-lg bg-white border border-border text-center hover:shadow-lg transition">
                <Clock className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">Hours</h3>
                <p className="text-sm text-muted-foreground">Mon-Fri: 8am - 6pm PT</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Send us a Message</h2>
              <p className="text-muted-foreground">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                >
                  <option value="">Select a service...</option>
                  <option value="managed-it">Managed IT Services</option>
                  <option value="cybersecurity">Cybersecurity</option>
                  <option value="cloud">Cloud & Infrastructure</option>
                  <option value="digital-workplace">Digital Workplace</option>
                  <option value="network">Network & Connectivity</option>
                  <option value="backup">Backup & Business Continuity</option>
                  <option value="consultancy">Consultancy</option>
                  <option value="professional">Professional Services</option>
                  <option value="b2b-contracts">B2B IT Contracts</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary bg-white"
                  placeholder="Tell us about your IT challenges and goals..."
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="b2bContract"
                  name="b2bContract"
                  checked={formData.b2bContract}
                  onChange={handleChange}
                  className="w-4 h-4 border border-border rounded cursor-pointer"
                />
                <label htmlFor="b2bContract" className="text-sm text-muted-foreground cursor-pointer">
                  I'm interested in learning about B2B IT Contracts
                </label>
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                Send Message
              </Button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
