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
    <footer className="bg-black border-t border-[#202020]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl tracking-wider text-white">
                AMBARSARI
              </span>
              <span className="font-display text-2xl tracking-wider text-[#FFC000]">
                CHASKA
              </span>
            </div>
            <p className="text-[#7D7D7D] text-sm leading-relaxed">
              Birmingham&apos;s Premier Vegetarian Street Food - bringing authentic
              taste of Indian street food to events across the West Midlands.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7D7D7D] hover:text-[#FFC000] transition-colors"
                aria-label="Instagram"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7D7D7D] hover:text-[#FFC000] transition-colors"
                aria-label="Facebook"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7D7D7D] hover:text-[#FFC000] transition-colors"
                aria-label="Twitter"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#7D7D7D] hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Our Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((service) => (
                <li key={service} className="text-[#7D7D7D] text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-[#7D7D7D] text-sm">
                <MapPin size={18} className="text-[#FFC000] shrink-0 mt-0.5" />
                <span>113 Stuarts Road, Birmingham B33 8UX, UK</span>
              </li>
              <li className="flex items-center gap-3 text-[#7D7D7D] text-sm">
                <Phone size={18} className="text-[#FFC000] shrink-0" />
                <span>Contact for quote</span>
              </li>
              <li className="flex items-center gap-3 text-[#7D7D7D] text-sm">
                <Mail size={18} className="text-[#FFC000] shrink-0" />
                <span>Contact for inquiry</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#202020] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#7D7D7D] text-xs">
            &copy; {new Date().getFullYear()} Ambarsari Chaska Ltd. All rights reserved.
          </p>
          <p className="text-[#7D7D7D] text-xs">
            Company No. 16933213 | Registered in England and Wales
          </p>
        </div>
      </div>
    </footer>
  )
}