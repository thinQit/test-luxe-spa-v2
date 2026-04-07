export const dynamic = 'force-dynamic';

import AuroraHero from "@/components/AuroraHero"
import SiteContainer from "@/components/SiteContainer"
import SectionHeading from "@/components/SectionHeading"
import TeamGrid from "@/components/TeamGrid"
import FeaturesCards3D from "@/components/FeaturesCards3D"
import CTASparkles from "@/components/CTASparkles"
import ScrollReveal from "@/components/ScrollReveal"

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <AuroraHero
        headline="Luxury wellness, grounded in expertise and care."
        subheadline="Serenity Spa was created for people who want results without rushing—where every detail supports calm, comfort, and confidence."
        primaryCta={{ label: "Meet the Team", href: "/about#team" }}
        secondaryCta={{ label: "Book a Visit", href: "/booking" }}
      />

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <FeaturesCards3D
              badge="Our Story"
              title="A modern day spa with an old-world sense of hospitality."
              subtitle="From warm towels to personalized aromatherapy, we focus on the small details that make you feel cared for."
              features={[
                {
                  icon: "Sparkles",
                  title: "Personalized consultations",
                  description: "We tailor pressure, focus areas, and skincare steps to your goals and sensitivities.",
                },
                {
                  icon: "Heart",
                  title: "Premium, gentle ingredients",
                  description: "Barrier-supportive formulas designed for real skin, especially sensitive skin.",
                },
                {
                  icon: "Clock3",
                  title: "A calm, unhurried pace",
                  description: "We build in time for intake, transitions, and post-treatment grounding.",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="team" className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <TeamGrid
              headline="Therapist profiles"
              subheadline="Licensed professionals with specialized training—so you can relax knowing you’re in expert hands."
              members={[
                {
                  name: "Ava Chen, LMT",
                  title: "Lead Massage Therapist",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577357/site-images/team-people/1181738.jpg",
                  bio: "Slow, precise work for desk-related tension and stress headaches.",
                },
                {
                  name: "Sofia Martinez, LE",
                  title: "Senior Esthetician",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577321/site-images/team-people/1181622.jpg",
                  bio: "Barrier health specialist focused on glow without irritation.",
                },
                {
                  name: "Nina Patel, LMT",
                  title: "Massage Therapist",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/10375912.jpg",
                  bio: "Warm, rhythmic sessions ideal for stress relief and prenatal care.",
                },
                {
                  name: "Grace Kim, LE",
                  title: "Esthetician",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577181/site-images/beauty-salon/11169551.jpg",
                  bio: "Results-driven clarifying treatments and texture-focused facials.",
                },
              ]}
            />
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-muted/40">
          <SiteContainer>
            <SectionHeading
              headline="Professional standards you can feel."
              subheadline="We prioritize safety, cleanliness, and continuing education—because luxury should also be responsible."
            />
            <div className="mt-8 grid md:grid-cols-4 gap-6">
              <div className="rounded-xl border border-border bg-card p-6 card-hover">100% Licensed professionals</div>
              <div className="rounded-xl border border-border bg-card p-6 card-hover">4.9/5 Average client rating</div>
              <div className="rounded-xl border border-border bg-card p-6 card-hover">6 private suites</div>
              <div className="rounded-xl border border-border bg-card p-6 card-hover">Quarterly training</div>
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-24 md:py-28 bg-background">
          <SiteContainer>
            <CTASparkles
              title="Your next calm moment is one booking away."
              subtitle="Choose a treatment that matches your goals—or let us recommend one based on how you’re feeling right now."
              ctaLabel="Book Now"
              ctaHref="/booking"
              secondaryCtaLabel="Message Concierge"
              secondaryCtaHref="/contact"
            />
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
