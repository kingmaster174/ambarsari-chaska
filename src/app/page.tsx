"use client"

import { useState } from "react"
import { ScrollCanvas } from "@/components/ScrollCanvas"
import { LoadingScreen } from "@/components/LoadingScreen"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, Utensils, Users, Calendar, Award } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Utensils,
    title: "Authentic Street Food",
    description:
      "Traditional Indian flavors prepared in clay pots (kulhad) for authentic taste.",
  },
  {
    icon: Users,
    title: "Perfect for Events",
    description:
      "From intimate gatherings to large festivals, we cater events of all sizes.",
  },
  {
    icon: Calendar,
    title: "Flexible Booking",
    description:
      "Easy online booking with custom menu options for your special day.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description:
      "Fresh ingredients, handmade dishes, and friendly service every time.",
  },
]

const services = [
  "Street Food Catering",
  "Festival Catering",
  "Vegetarian Catering",
  "Corporate Events",
  "Private Parties",
  "Food Vans",
]

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />
  }

  return (
    <>
      {/* Hero Section with Scroll Animation */}
      <ScrollCanvas />

      {/* Transition spacer with gradient */}
      <div className="h-24 bg-gradient-to-b from-black to-[#0a0a0a] relative z-10" />

      {/* About Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-24 bg-[#0a0a0a] relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-6 md:space-y-8">
              <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
                Our Story
              </p>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase text-white leading-[0.95]">
                Street Food,<br />
                <span className="text-[#FFC000]">Elevated.</span>
              </h2>
              <p className="text-[#8A8A8A] text-base md:text-lg leading-relaxed max-w-lg">
                Birmingham&apos;s Premier Vegetarian Street Food - bringing the authentic
                taste of Indian street food to events across Birmingham and the West
                Midlands. Our signature Kulhad Pizza draws crowds with its perfect
                cheese pull, while our handmade momos steal the show at every event.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/about">
                  <Button variant="default" size="lg" className="px-8 py-3">
                    Learn Our Story
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button variant="outline" size="lg" className="px-8 py-3">
                    View Menu
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {services.map((service, index) => (
                <div
                  key={service}
                  className="bg-[#1A1A1A] p-5 md:p-6 border border-[#333333] hover:border-[#FFC000] hover:bg-[#222222] transition-all duration-300"
                >
                  <p className="font-display text-base md:text-lg text-white mb-2">{service}</p>
                  <p className="font-display text-xs text-[#666666] mt-2">
                    0{index + 1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#FFC000]/30 to-transparent" />

      {/* Features Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-24 bg-black relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16 md:mb-24">
            <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Why Choose Us
            </p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase text-white leading-[0.95]">
              The Chaska Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="bg-[#1A1A1A] border-[#333333] p-6 md:p-8 hover:border-[#FFC000]/50 transition-all duration-300">
                  <CardContent className="p-0 space-y-4">
                    <Icon className="w-12 h-12 md:w-16 md:h-16 text-[#FFC000]" />
                    <CardTitle className="text-lg md:text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-[#7A7A7A] text-sm leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-8 md:px-16 lg:px-24 bg-[#0a0a0a] relative z-10">
        <div className="max-w-4xl mx-auto text-center w-full space-y-8">
          <h2 className="font-display text-4xl md:text-6xl lg:text-8xl uppercase text-white leading-[0.95]">
            Ready to Elevate<br />
            <span className="text-[#FFC000]">Your Event?</span>
          </h2>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Let us bring our authentic vegetarian street food to your next event.
            From corporate gatherings to private celebrations, we make every
            occasion unforgettable.
          </p>
          <Link href="/contact" className="inline-block pt-4">
            <Button variant="default" size="lg" className="group px-10 py-4">
              Get Your Quote
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}