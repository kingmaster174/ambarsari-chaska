"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="pt-48 md:pt-56 lg:pt-64 pb-20 px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-6">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white mb-8 leading-[0.95]">
            Let&apos;s Create<br />
            <span className="text-[#FFC000]">Together</span>
          </h1>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Ready to elevate your next event with authentic vegetarian street food?
            Get in touch for a custom quote.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-6 md:p-8">
              {isSubmitted ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <h3 className="font-display text-3xl text-[#FFC000] mb-4">
                      Thank You!
                    </h3>
                    <p className="text-[#8A8A8A]">
                      We&apos;ve received your enquiry and will be in touch shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                      placeholder="John Smith"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                        placeholder="07700 900123"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="eventType"
                        className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                      >
                        Event Type
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                      >
                        <option value="">Select event type</option>
                        <option value="birthday">Birthday Party</option>
                        <option value="wedding">Wedding</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="festival">Festival</option>
                        <option value="private">Private Party</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="eventDate"
                        className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                      >
                        Event Date
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guestCount"
                      className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                    >
                      Estimated Guests
                    </label>
                    <input
                      type="number"
                      id="guestCount"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      min="10"
                      className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors"
                      placeholder="50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="font-display text-sm uppercase tracking-wider text-white mb-2 block"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-[#151515] border border-[#333333] text-white px-4 py-3.5 focus:border-[#FFC000] focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your event..."
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full mt-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Enquiry"}
                    {!isSubmitting && <Send className="ml-2 w-5 h-5" />}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl uppercase text-white mb-6">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-[#FFC000] shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-lg text-white">Address</p>
                      <p className="text-[#8A8A8A]">
                        113 Stuarts Road<br />
                        Birmingham B33 8UX<br />
                        United Kingdom
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-[#FFC000] shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-lg text-white">Phone</p>
                      <p className="text-[#8A8A8A]">Available upon request</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-[#FFC000] shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-lg text-white">Email</p>
                      <p className="text-[#8A8A8A]">Available upon request</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-[#FFC000] shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-lg text-white">Response Time</p>
                      <p className="text-[#8A8A8A]">
                        We typically respond within 24-48 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-6">
                <h3 className="font-display text-xl uppercase text-white mb-4">
                  Quick Enquiry
                </h3>
                <p className="text-[#8A8A8A] text-sm mb-4">
                  Not ready for a full form? Send us a quick message with your
                  basic event details and we&apos;ll get back to you with options.
                </p>
                <p className="text-[#8A8A8A] text-sm">
                  We cover Birmingham, West Midlands, and wider UK for larger events.
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-6">
                <h3 className="font-display text-xl uppercase text-[#FFC000] mb-3">
                  Company Details
                </h3>
                <p className="text-[#8A8A8A] text-sm">
                  <strong className="text-white">Company:</strong> Ambarsari Chaska Ltd<br />
                  <strong className="text-white">Number:</strong> 16933213<br />
                  <strong className="text-white">Type:</strong> Private Limited Company<br />
                  <strong className="text-white">Incorporated:</strong> December 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}