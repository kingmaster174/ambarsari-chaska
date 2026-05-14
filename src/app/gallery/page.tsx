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
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
            Gallery
          </p>
          <h1 className="font-display text-6xl md:text-8xl uppercase text-white mb-6">
            Our<br />
            <span className="text-[#FFC000]">Excellence</span>
          </h1>
          <p className="text-[#7D7D7D] text-lg max-w-2xl mx-auto">
            A visual journey through our street food experiences, event setups,
            and signature dishes.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.title}
                className="relative group bg-[#202020] border border-[#333333] hover:border-[#FFC000] transition-all duration-300 aspect-square overflow-hidden"
              >
                {/* Placeholder for actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-display text-[#7D7D7D] text-center px-4">
                    {item.placeholder}
                  </p>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-2">
                      {item.category}
                    </p>
                    <p className="font-display text-2xl text-white">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[#7D7D7D] mt-8">
            Contact us to see more photos of our food and events
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl uppercase text-white mb-4">
            Want to See More?
          </h2>
          <p className="text-[#7D7D7D] mb-8">
            Follow us on social media for daily updates and mouth-watering photos.
          </p>
          <Link href="/contact">
            <Button variant="default" size="lg">
              Contact Us
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}