import Link from "next/link"
import { MapPin, Phone, Mail, Globe } from "lucide-react"

const footerLinks = {
  quickLinks: [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/services", label: "Services" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    "Street Food Catering",
    "Festival Catering",
    "Vegetarian Catering",
    "Corporate Events",
    "Private Parties",
    "Food Vans",
  ],
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#252525]">
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl md:text-2xl tracking-wider text-white">
                AMBARSARI
              </span>
              <span className="font-display text-xl md:text-2xl tracking-wider text-[#FFC000]">
                CHASKA
              </span>
            </div>
            <p className="text-[#8A8A8A] text-sm leading-relaxed max-w-xs">
              Birmingham&apos;s Premier Vegetarian Street Food - bringing authentic
              taste of Indian street food to events across the West Midlands.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8A8A8A] hover:text-[#FFC000] transition-colors p-2 hover:bg-white/5"
                aria-label="Instagram"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8A8A8A] hover:text-[#FFC000] transition-colors p-2 hover:bg-white/5"
                aria-label="Facebook"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8A8A8A] hover:text-[#FFC000] transition-colors p-2 hover:bg-white/5"
                aria-label="Twitter"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8A8A8A] hover:text-white transition-colors text-sm inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000]">
              Our Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service) => (
                <li key={service} className="text-[#8A8A8A] text-sm py-1">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000]">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#8A8A8A] text-sm">
                <MapPin size={18} className="text-[#FFC000] shrink-0 mt-0.5" />
                <span>113 Stuarts Road, Birmingham B33 8UX, UK</span>
              </li>
              <li className="flex items-center gap-3 text-[#8A8A8A] text-sm">
                <Phone size={18} className="text-[#FFC000] shrink-0" />
                <span>Contact for quote</span>
              </li>
              <li className="flex items-center gap-3 text-[#8A8A8A] text-sm">
                <Mail size={18} className="text-[#FFC000] shrink-0" />
                <span>Contact for inquiry</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#252525] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#666666] text-xs">
            &copy; {new Date().getFullYear()} Ambarsari Chaska Ltd. All rights reserved.
          </p>
          <p className="text-[#666666] text-xs">
            Company No. 16933213 | Registered in England and Wales
          </p>
        </div>
      </div>
    </footer>
  )
}