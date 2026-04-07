"use client"


export const dynamic = 'force-dynamic';
import AuroraHero from "@/components/AuroraHero"
import SiteContainer from "@/components/SiteContainer"
import SectionHeading from "@/components/SectionHeading"
import ContactForm from "@/components/ContactForm"
import FAQAccordion from "@/components/FAQAccordion"
import ScrollReveal from "@/components/ScrollReveal"

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <AuroraHero
        headline="Questions? Our concierge team is here."
        subheadline="Ask about the right facial for your skin, the best massage for tension, or how memberships work. We respond within 1 business day."
        primaryCta={{ label: "Send a Message", href: "/contact#form" }}
        secondaryCta={{ label: "Call (415) 555-0138", href: "tel:+14155550138" }}
      />

      <ScrollReveal>
        <section id="form" className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading
              headline="Send a message"
              subheadline="Tell us what you’re looking for and any sensitivities or preferences. We’ll guide you to the best option."
            />
            <div className="mt-10">
              <ContactForm />
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <SectionHeading
              headline="Location & hours"
              subheadline="Arrive 10 minutes early to enjoy tea service and settle in."
            />
            <div className="mt-8 grid md:grid-cols-2 gap-8">
              <div className="rounded-xl border border-border bg-card p-6">
                <p>214 Rosewood Ave, Suite 120, San Francisco, CA 94103</p>
                <p className="mt-3">Mon–Fri: 9:00am–8:00pm</p>
                <p>Sat: 9:00am–6:00pm</p>
                <p>Sun: 10:00am–5:00pm</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p>Validated parking in Rosewood Garage (Linden St entrance).</p>
                <p className="mt-3">
                  Wheelchair accessible entrance and treatment suite available (request when booking).
                </p>
              </div>
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="policies" className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading headline="Policies & FAQs" subheadline="A calm experience starts with clarity." />
            <div className="mt-10">
              <FAQAccordion
                items={[
                  {
                    question: "What is your cancellation policy?",
                    answer:
                      "We request 24 hours notice to change or cancel an appointment. Late cancellations may be charged 50% of the service price; no-shows may be charged 100%.",
                  },
                  {
                    question: "Do you accept walk-ins?",
                    answer:
                      "We welcome walk-ins when available, but booking ahead is recommended—especially for evenings and weekends.",
                  },
                  {
                    question: "Can you accommodate sensitive skin or allergies?",
                    answer:
                      "Yes. Please note sensitivities in your booking request or message us. We can adjust products, fragrance, and treatment steps.",
                  },
                  {
                    question: "Is gratuity included?",
                    answer: "Gratuity is not included. It’s always optional and appreciated.",
                  },
                ]}
              />
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
