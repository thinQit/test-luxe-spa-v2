import "./globals.css"
import type { Metadata } from "next"
import { Cormorant_Garamond, Montserrat } from "next/font/google"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Serenity Spa | Luxury Day Spa & Wellness Center in San Francisco",
  description:
    "Serenity Spa is a luxury day spa offering massages, facials, and body wraps. Book online, explore memberships, and meet our licensed therapists.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${montserrat.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="Serenity Spa"
          navItems={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Booking", href: "/booking" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Book Now"
          ctaHref="/booking"
        />
        {children}
        <Footer
          brand="Serenity Spa"
          description="Luxury day spa rituals designed to restore calm, glow, and balance."
          columns={[
            {
              title: "Serenity Spa",
              links: [
                { label: "About", href: "/about" },
                { label: "Booking", href: "/booking" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Treatments",
              links: [
                { label: "Massages", href: "/booking#treatments" },
                { label: "Facials", href: "/booking#treatments" },
                { label: "Body Wraps", href: "/booking#treatments" },
                { label: "Memberships", href: "/booking#memberships" },
              ],
            },
            {
              title: "Policies",
              links: [
                { label: "Cancellation Policy (24 hours)", href: "/contact#policies" },
                { label: "Gift Cards", href: "/booking#gift-cards" },
              ],
            },
          ]}
          copyright="© 2026 Serenity Spa. All rights reserved."
        />
      </body>
    </html>
  )
}
