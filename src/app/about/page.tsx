import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, MapPin, Calendar } from "lucide-react"
import Link from "next/link"

const values = [
  {
    title: "Authentic Tradition",
    description:
      "We honor traditional Indian street food recipes passed down through generations, prepared in authentic kulhads.",
  },
  {
    title: "Fresh & Bold",
    description:
      "Every dish is prepared fresh using the finest ingredients for flavors that excite and satisfy.",
  },
  {
    title: "Customer First",
    description:
      "Your satisfaction is our priority. We work closely with every client to ensure their vision comes to life.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="pt-48 md:pt-56 lg:pt-64 pb-20 px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <p className="font-display text-sm uppercase tracking-widest text-[#FFC000]">
                About Us
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
                Our Story of<br />
                <span className="text-[#FFC000]">Passion & Flavor</span>
              </h1>
              <p className="text-[#8A8A8A] text-base md:text-lg leading-relaxed">
                Ambarsari Chaska was born from a deep love for authentic Indian street
                food and a desire to share its incredible flavors with Birmingham and
                the West Midlands. Our founder&apos;s vision was simple: bring the
                genuine taste of Indian street food to events, prepared with the same
                care and tradition as the original recipes.
              </p>
              <p className="text-[#8A8A8A] text-base md:text-lg leading-relaxed">
                Today, we specialize in vegetarian catering that celebrates the rich
                diversity of Indian cuisine. From our signature Kulhad Pizza with its
                perfect cheese pull to hand-crafted momos, every dish tells a story of
                tradition, innovation, and dedication to excellence.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#1A1A1A] p-6 border border-[#2A2A2A] hover:border-[#FFC000] transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <MapPin className="w-8 h-8 text-[#FFC000]" />
                  <div>
                    <p className="font-display text-lg text-white">Based in Birmingham</p>
                    <p className="text-[#7A7A7A] text-sm">Serving West Midlands and beyond</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#1A1A1A] p-6 border border-[#2A2A2A] hover:border-[#FFC000] transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <Calendar className="w-8 h-8 text-[#FFC000]" />
                  <div>
                    <p className="font-display text-lg text-white">Company Established</p>
                    <p className="text-[#7A7A7A] text-sm">December 2025</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#1A1A1A] p-6 border border-[#2A2A2A] hover:border-[#FFC000] transition-colors">
                <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-2">
                  Company Details
                </p>
                <p className="text-[#7A7A7A] text-sm">
                  Ambarsari Chaska Ltd<br />
                  Company No. 16933213<br />
                  113 Stuarts Road, Birmingham B33 8UX
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Our Values
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value) => (
              <Card
                key={value.title}
                className="bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#FFC000] transition-all duration-300"
              >
                <CardContent className="p-6 md:p-8">
                  <CardTitle className="text-xl md:text-2xl text-white mb-3">
                    {value.title}
                  </CardTitle>
                  <p className="text-[#7A7A7A] text-sm md:text-base leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] aspect-square flex items-center justify-center">
              <p className="font-display text-[#666666] text-center px-8">
                [Chef Image]
              </p>
            </div>

            <div className="space-y-6">
              <p className="font-display text-sm uppercase tracking-widest text-[#FFC000]">
                Meet Our Chef
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
                Vikas Sharma
              </h2>
              <p className="text-[#8A8A8A] text-base md:text-lg leading-relaxed">
                With years of experience in Indian cuisine and a passion for bringing
                people together through food, Vikas leads our team with creativity and
                dedication. His vision of elevating street food while preserving its
                authentic roots has been the driving force behind Ambarsari Chaska.
              </p>
              <p className="text-[#8A8A8A] text-base md:text-lg leading-relaxed">
                Every dish that leaves our kitchen carries his commitment to quality
                and his belief that great food has the power to create unforgettable
                moments and memories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
            Experience Our Passion
          </h2>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-xl mx-auto">
            Let us bring the authentic taste of Indian street food to your next event.
          </p>
          <Link href="/contact" className="inline-block pt-4">
            <Button variant="default" size="lg" className="px-8 py-3">
              Get in Touch
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}