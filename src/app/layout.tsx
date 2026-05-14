import type { Metadata } from "next"
import { Bebas_Neue, Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ScrollProgress } from "@/components/ScrollProgress"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ambarsari Chaska | Luxury Street Food Catering",
  description:
    "Birmingham's Premier Vegetarian Street Food - Authentic Indian street food for unforgettable events. Kulhad pizza, handmade momos, and more.",
  keywords: [
    "street food",
    "catering",
    "Birmingham",
    "vegetarian",
    "Indian food",
    "kulhad pizza",
    "event catering",
  ],
  authors: [{ name: "Ambarsari Chaska Ltd" }],
  openGraph: {
    title: "Ambarsari Chaska | Luxury Street Food Catering",
    description:
      "Birmingham's Premier Vegetarian Street Food - Authentic Indian street food for unforgettable events.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-black text-white antialiased">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}