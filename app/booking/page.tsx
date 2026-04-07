"use client"


export const dynamic = 'force-dynamic';
import AuroraHero from "@/components/AuroraHero"
import SiteContainer from "@/components/SiteContainer"
import SectionHeading from "@/components/SectionHeading"
import MembershipPricing from "@/components/MembershipPricing"
import PricingTable from "@/components/PricingTable"
import BookingForm from "@/components/BookingForm"
import CTASparkles from "@/components/CTASparkles"
import ScrollReveal from "@/components/ScrollReveal"

export default function BookingPage() {
  return (
    <main className="bg-background text-foreground">
      <AuroraHero
        headline="Book your treatment—simple, fast, and confirmed instantly."
        subheadline="Choose a service, pick a therapist (optional), and select a time. Not sure what to book? Tell us your goal and we’ll guide you."
        primaryCta={{ label: "Check Availability", href: "/booking#availability" }}
        secondaryCta={{ label: "View Membership Plans", href: "/booking#memberships" }}
      />

      <ScrollReveal>
        <section id="treatments" className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading
              headline="Treatments menu"
              subheadline="All services include a brief consultation and customized aromatherapy."
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="memberships" className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <PricingTable
              headline="Membership plans"
              subheadline="Consistent care is where results happen. Members get priority booking and preferred pricing on add-ons."
              tiers={[
                {
                  name: "Essential Calm",
                  price: "$129",
                  period: "/month",
                  description: "One 60-minute massage or facial each month.",
                  features: [
                    "1x 60-min service/month",
                    "10% off add-ons and retail",
                    "Priority booking window",
                  ],
                  ctaLabel: "Join Membership",
                  ctaHref: "/booking#availability",
                },
                {
                  name: "Radiance Plus",
                  price: "$189",
                  period: "/month",
                  description: "Our most popular plan for glow + stress relief.",
                  features: [
                    "1x 75-min service/month",
                    "15% off add-ons and retail",
                    "Complimentary aromatherapy upgrade",
                  ],
                  ctaLabel: "Join Membership",
                  ctaHref: "/booking#availability",
                  highlighted: true,
                },
                {
                  name: "Serenity Signature",
                  price: "$269",
                  period: "/month",
                  description: "For those who want consistent, premium care.",
                  features: [
                    "2x 60-min services/month",
                    "20% off add-ons and retail",
                    "Priority weekend booking",
                  ],
                  ctaLabel: "Join Membership",
                  ctaHref: "/booking#availability",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="availability" className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading
              headline="Request a time (mock booking)"
              subheadline="Submit your details and our concierge team will confirm by email within 1 business day."
            />
            <div className="mt-10">
              <BookingForm />
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="gift-cards" className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <CTASparkles
              title="Give the gift of calm."
              subtitle="Digital gift cards are delivered instantly and can be used for any treatment or product in-spa."
              ctaLabel="Buy a Gift Card"
              ctaHref="/contact"
              secondaryCtaLabel="Ask About Packages"
              secondaryCtaHref="/contact"
            />
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
