import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const menuItems = [
  {
    name: "Kulhad Pizza",
    description: "Our signature dish - perfectly baked pizza served in a clay pot with irresistible cheese pull",
    price: "£7.99",
    tag: "Signature",
    image: "/menu-items/kulhadpizza.png",
  },
  {
    name: "Steamed Momos",
    description: "Handmade dumplings with blend of vegetables, steamed to perfection",
    price: "£7.99",
    tag: "Popular",
    image: "/menu-items/steamedmomos.png",
  },
  {
    name: "Fried Momos",
    description: "Crispy golden exterior with soft interior, double-fried for perfect crunch",
    price: "£7.99",
    tag: "",
    image: "/menu-items/friedmomos.png",
  },
  {
    name: "Cheese Burst Momos",
    description: "Melted cheese center that stretches with every bite",
    price: "£8.49",
    tag: "",
    image: "/menu-items/cheeseburstmomos.png",
  },
  {
    name: "Kulhad Chai (Tandoori)",
    description: "Traditional Indian tea served in super-heated clay cups for genuine smoky flavor",
    price: "£3.99",
    tag: "",
    image: "/menu-items/kulhadchaitandoori.png",
  },
  {
    name: "Street Noodles",
    description: "Authentic Hakka noodles with vegetables and wok-tossed char",
    price: "£7.00",
    tag: "",
    image: "/menu-items/hakkanoodle.png",
  },
  {
    name: "Veg Spring Rolls",
    description: "Golden crispy rolls stuffed with vegetables and herbs",
    price: "£6.49",
    tag: "",
    image: "/menu-items/vegspringroll.png",
  },
  {
    name: "Chicken Spring Rolls",
    description: "Crispy rolls filled with seasoned chicken and vegetables",
    price: "£7.49",
    tag: "",
    image: "/menu-items/chickennoodlespringroll.png",
  },
  {
    name: "Masala Fries",
    description: "Crispy golden fries seasoned with Indian spice blend",
    price: "£3.99",
    tag: "",
    image: "/menu-items/masalafries.png",
  },
  {
    name: "Loaded Fries",
    description: "Fries loaded with cheese, sauces, and toppings",
    price: "£6.49",
    tag: "",
    image: "/menu-items/loadedfries.png",
  },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="pt-48 md:pt-56 lg:pt-64 pb-20 px-8 md:px-16 lg:px-24 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-6">
            Our Menu
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white mb-8 leading-[0.95]">
            Taste the<br />
            <span className="text-[#FFC000]">Authentic</span>
          </h1>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Fresh vegetarian street food prepared with love and served with pride.
            Every dish tells a story of tradition and innovation.
          </p>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <Card
                key={item.name}
                className="bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#FFC000] hover:bg-[#222222] transition-all duration-300 p-0 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80" />
                </div>
                <CardContent className="p-6 md:p-8 relative -mt-4">
                  <div className="flex justify-between items-start mb-4">
                    <CardTitle className="text-xl md:text-2xl text-white">
                      {item.name}
                    </CardTitle>
                    {item.tag && (
                      <span className="font-display text-xs uppercase tracking-wider text-[#FFC000] border border-[#FFC000] px-2 py-1">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <CardDescription className="text-[#7A7A7A] text-sm md:text-base leading-relaxed mb-5">
                    {item.description}
                  </CardDescription>
                  <p className="font-display text-lg md:text-xl text-[#FFC000]">{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-8 md:px-16 lg:px-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-white leading-[0.95]">
            Want a Custom Menu?
          </h2>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-xl mx-auto">
            We can tailor our menu to suit your event requirements and dietary needs.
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