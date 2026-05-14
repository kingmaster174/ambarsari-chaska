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

      {/* About Section */}
      <section className="py-32 px-8 md:px-16 lg:px-24 bg-black relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
                Our Story
              </p>
              <h2 className="font-display text-5xl md:text-7xl uppercase text-white mb-6">
                Street Food,<br />
                <span className="text-[#FFC000]">Elevated.</span>
              </h2>
              <p className="text-[#7D7D7D] text-lg leading-relaxed mb-8">
                Birmingham&apos;s Premier Vegetarian Street Food - bringing the authentic
                taste of Indian street food to events across Birmingham and the West
                Midlands. Our signature Kulhad Pizza draws crowds with its perfect
                cheese pull, while our handmade momos steal the show at every event.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about">
                  <Button variant="default" size="lg">
                    Learn Our Story
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button variant="outline" size="lg">
                    View Menu
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={service}
                  className="bg-[#202020] p-6 border border-[#333333] hover:border-[#FFC000] transition-colors"
                >
                  <p className="font-display text-lg text-white">{service}</p>
                  <p className="font-display text-sm text-[#7D7D7D] mt-1">
                    0{services.indexOf(service) + 1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-8 md:px-16 lg:px-24 bg-[#0a0a0a] relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Why Choose Us
            </p>
            <h2 className="font-display text-5xl md:text-7xl uppercase text-white">
              The Chaska Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="bg-[#202020] border-[#333333] p-8">
                  <CardContent className="p-0">
                    <Icon className="w-16 h-16 text-[#FFC000] mb-6" />
                    <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 md:px-16 lg:px-24 bg-black border-t border-[#202020] relative z-10">
        <div className="max-w-4xl mx-auto text-center w-full">
          <h2 className="font-display text-5xl md:text-8xl uppercase text-white mb-8">
            Ready to Elevate<br />
            <span className="text-[#FFC000]">Your Event?</span>
          </h2>
          <p className="text-[#7D7D7D] text-lg mb-10 max-w-2xl mx-auto">
            Let us bring our authentic vegetarian street food to your next event.
            From corporate gatherings to private celebrations, we make every
            occasion unforgettable.
          </p>
          <Link href="/contact">
            <Button variant="default" size="lg" className="group">
              Get Your Quote
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}