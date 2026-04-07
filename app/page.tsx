export const dynamic = 'force-dynamic';

import { Button } from "@/components/ui/button"
import AuroraHero from "@/components/AuroraHero"
import SiteContainer from "@/components/SiteContainer"
import SectionHeading from "@/components/SectionHeading"
import ServiceCategory from "@/components/ServiceCategory"
import TeamGrid from "@/components/TeamGrid"
import GalleryMasonry from "@/components/GalleryMasonry"
import ProductCard from "@/components/ProductCard"
import TestimonialsAnimated from "@/components/TestimonialsAnimated"
import CTASparkles from "@/components/CTASparkles"
import ScrollReveal from "@/components/ScrollReveal"
import ContactForm from "@/components/ContactForm"

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <AuroraHero
        headline="A luxury day spa experience that brings your nervous system back to calm."
        subheadline="Serenity Spa blends clinical-grade skincare with deeply restorative bodywork—so you leave feeling lighter, brighter, and genuinely renewed."
        primaryCta={{ label: "Book an Appointment", href: "/booking" }}
        secondaryCta={{ label: "View Treatments & Pricing", href: "/booking#treatments" }}
      />

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40" id="treatments">
          <SiteContainer>
            <SectionHeading
              headline="Signature treatments, transparent pricing, no upsell pressure."
              subheadline="Choose a ritual for your body, skin, or both. Each service includes a consultation and a personalized aromatherapy blend."
            />
            <div className="mt-12 grid gap-8">
              <ServiceCategory title="Massages" />
              <ServiceCategory title="Facials" />
              <ServiceCategory title="Body Wraps" />
            </div>
            <div className="mt-10">
              <Button className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105">
                Book a Treatment
              </Button>
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <TeamGrid
              headline="Meet your therapists—highly trained, deeply attentive."
              subheadline="Our team blends technique with intuition. Every session begins with a short consultation so your treatment matches your body and your day."
              members={[
                {
                  name: "Ava Chen, LMT",
                  title: "Lead Massage Therapist",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577325/site-images/team-people/10347164.jpg",
                  bio: "Specializes in deep tissue and myofascial release for chronic tension.",
                },
                {
                  name: "Sofia Martinez, LE",
                  title: "Senior Esthetician",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577351/site-images/team-people/12903244.jpg",
                  bio: "Known for barrier repair facials and sensitive-skin protocols.",
                },
                {
                  name: "Nina Patel, LMT",
                  title: "Massage Therapist",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/1181405.jpg",
                  bio: "Expert in Swedish, hot stone, and prenatal comfort massage.",
                },
                {
                  name: "Grace Kim, LE",
                  title: "Esthetician",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577335/site-images/team-people/1181734.jpg",
                  bio: "Focuses on clarifying facials, extractions, and texture refinement.",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <GalleryMasonry
              headline="A space designed for quiet luxury."
              subheadline="Soft lighting, warm linens, and thoughtful details—so your treatment feels like stepping out of the city and into stillness."
              images={[
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577208/site-images/beauty-salon/12304514.jpg",
                  alt: "Spa reception with warm blush and cream tones",
                  caption: "Reception & tea service",
                },
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577228/site-images/beauty-salon/10318043.jpg",
                  alt: "Treatment room with soft linens",
                  caption: "Private treatment suites",
                },
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577184/site-images/beauty-salon/1319462.jpg",
                  alt: "Facial station with curated skincare",
                  caption: "Facial & skincare studio",
                },
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577215/site-images/beauty-salon/14615061.jpg",
                  alt: "Relaxation lounge seating",
                  caption: "Post-treatment lounge",
                },
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577212/site-images/beauty-salon/1654834.jpg",
                  alt: "Retail skincare shelf",
                  caption: "Curated retail essentials",
                },
                {
                  url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577183/site-images/beauty-salon/15659458.jpg",
                  alt: "Hot stone setup",
                  caption: "Hot stone ritual",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <CTASparkles
              title="Ready to feel like yourself again?"
              subtitle="Book online in under a minute. Prefer help choosing? Tell us your goals and we’ll recommend the perfect treatment."
              ctaLabel="Start Booking"
              ctaHref="/booking"
              secondaryCtaLabel="Call (415) 555-0138"
              secondaryCtaHref="tel:+14155550138"
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading
              headline="Bring the glow home—curated skincare & body care."
              subheadline="We stock a small, high-performing edit of products we actually use in treatments—chosen for sensitive skin and visible results."
            />
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ProductCard name="Serenity Ceramide Cream" price="$58" tag="Best seller" />
              <ProductCard name="Rosewater Hydration Mist" price="$28" tag="Sensitive-skin friendly" />
              <ProductCard name="Enzyme Polish" price="$42" tag="Glow" />
              <ProductCard name="Body Oil: Neroli + Jojoba" price="$36" tag="Aromatherapy" />
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <TestimonialsAnimated
              title="Loved by clients who value calm, craft, and results."
              subtitle="Real feedback from guests who come to Serenity Spa for stress relief, skin confidence, and consistent care."
              autoplay
              testimonials={[
                {
                  quote:
                    "My skin looked brighter immediately, but what surprised me most was how relaxed I felt. The whole experience is quiet luxury.",
                  name: "Jasmine R.",
                  designation: "Rose Quartz Glow Facial",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg",
                },
                {
                  quote:
                    "Ava found the exact spots causing my shoulder pain and worked them out without it feeling aggressive.",
                  name: "Michael T.",
                  designation: "Deep Tissue Reset",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577327/site-images/team-people/12899112.jpg",
                },
                {
                  quote:
                    "Nina made me feel so supported and safe. I booked my next prenatal session before I left.",
                  name: "Priya S.",
                  designation: "Prenatal Comfort Massage",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577363/site-images/team-people/12903169.jpg",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40" id="contact">
          <SiteContainer>
            <SectionHeading
              headline="Visit Serenity Spa in the heart of the city—then step into stillness."
              subheadline="Questions about treatments, memberships, or gift cards? Send a note and our concierge team will reply within 1 business day."
            />
            <div className="mt-10">
              <ContactForm />
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
