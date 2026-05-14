import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Street Food Catering",
    description: "Bring the authentic taste of Indian street food to your event with our mobile kitchen setup.",
  },
  {
    title: "Festival Catering",
    description: "From food festivals to cultural celebrations, we bring high-energy food experiences.",
  },
  {
    title: "Vegetarian Catering",
    description: "Expert vegetarian and vegan options that delight every palate with bold flavors.",
  },
  {
    title: "Baby Shower Catering",
    description: "Celebrate new beginnings with our carefully curated menu for baby showers.",
  },
  {
    title: "Business Lunch Catering",
    description: "Impress your clients and colleagues with professional catering for meetings.",
  },
  {
    title: "Food Vans",
    description: "Our fully-equipped food vans bring the complete street food experience anywhere.",
  },
  {
    title: "Birthday Party Catering",
    description: "Make birthdays special with our fun and flavorful street food spread.",
  },
  {
    title: "Corporate Event Catering",
    description: "From team events to company celebrations, we handle events of all sizes.",
  },
  {
    title: "Mobile Caterers",
    description: "Fully mobile setup that brings restaurant-quality food to your location.",
  },
  {
    title: "Private Party Catering",
    description: "Intimate gatherings to large celebrations, tailored to your vision.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
            Our Services
          </p>
          <h1 className="font-display text-6xl md:text-8xl uppercase text-white mb-6">
            Catering<br />
            <span className="text-[#FFC000]">Excellence</span>
          </h1>
          <p className="text-[#7D7D7D] text-lg max-w-2xl mx-auto">
            From intimate gatherings to large festivals, we bring authentic vegetarian
            street food to events across Birmingham and the West Midlands.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="bg-[#202020] border-[#333333] hover:border-[#FFC000] transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <p className="font-display text-5xl text-[#202020] group-hover:text-[#FFC000]/20 transition-colors mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <CardTitle className="text-2xl text-white mb-3">
                    {service.title}
                  </CardTitle>
                  <p className="text-[#7D7D7D] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Simple Process
            </p>
            <h2 className="font-display text-5xl uppercase text-white">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Contact Us", desc: "Reach out with your event details and requirements." },
              { step: "02", title: "Custom Quote", desc: "We create a tailored menu and pricing for your event." },
              { step: "03", title: "Enjoy", desc: "We handle everything - you just enjoy the food!" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <p className="font-display text-7xl text-[#FFC000] mb-4">{item.step}</p>
                <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
                <p className="text-[#7D7D7D]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-black border-t border-[#202020]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl uppercase text-white mb-4">
            Ready to Book?
          </h2>
          <p className="text-[#7D7D7D] mb-8">
            Get in touch for a custom quote tailored to your event.
          </p>
          <Link href="/contact">
            <Button variant="default" size="lg">
              Get Your Quote
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}