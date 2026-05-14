import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const galleryItems = [
  {
    title: "Kulhad Pizza",
    category: "Signature Dish",
    placeholder: "[Kulhad Pizza Image]",
  },
  {
    title: "Street Food Setup",
    category: "Events",
    placeholder: "[Street Food Setup Image]",
  },
  {
    title: "Handmade Momos",
    category: "Menu Item",
    placeholder: "[Momos Image]",
  },
  {
    title: "Festival Experience",
    category: "Events",
    placeholder: "[Festival Image]",
  },
  {
    title: "Food Van",
    category: "Services",
    placeholder: "[Food Van Image]",
  },
  {
    title: "Event Setup",
    category: "Catering",
    placeholder: "[Event Setup Image]",
  },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="pt-48 md:pt-56 lg:pt-64 pb-20 px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-6">
            Gallery
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white mb-8 leading-[0.95]">
            Our<br />
            <span className="text-[#FFC000]">Excellence</span>
          </h1>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A visual journey through our street food experiences, event setups,
            and signature dishes.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.title}
                className="relative group bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FFC000] hover:bg-[#222222] transition-all duration-300 aspect-square overflow-hidden"
              >
                {/* Placeholder for actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-display text-[#666666] text-center px-4">
                    {item.placeholder}
                  </p>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-2">
                      {item.category}
                    </p>
                    <p className="font-display text-xl md:text-2xl text-white">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[#8A8A8A] mt-10 text-sm md:text-base">
            Contact us to see more photos of our food and events
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
            Want to See More?
          </h2>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-xl mx-auto">
            Follow us on social media for daily updates and mouth-watering photos.
          </p>
          <Link href="/contact" className="inline-block pt-4">
            <Button variant="default" size="lg" className="px-8 py-3">
              Contact Us
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}