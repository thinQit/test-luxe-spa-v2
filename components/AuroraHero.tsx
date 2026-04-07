'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/backgrounds/aurora-background";
import { cn } from "@/lib/utils";

interface AuroraHeroProps {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  showMedia?: boolean;
}

export default function AuroraHero({
  title = "Serenity Spa: Luxury Wellness, Perfectly Tailored",
  subtitle = "Indulge in restorative massages, luminous facials, and holistic rituals in a calming, premium sanctuary.",
  imageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577177/site-images/beauty-salon/10517484.jpg",
  showMedia = true,
}: Partial<AuroraHeroProps>) {
  return (
    <AuroraBackground className="min-h-screen">
      <section className={cn("mx-auto grid max-w-7xl items-center gap-10 px-4 pt-32 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8")}>
        <div>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-[#B76E79] uppercase">Luxury Day Spa</p>
          <h1 className="font-[Cormorant_Garamond] text-5xl leading-tight text-[#2D2D2D] md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base text-[#2D2D2D]/80 md:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">Book a Treatment</Button>
            <Button variant="outline" className="rounded-lg border-[#B76E79]/40 text-[#2D2D2D]">
              Explore Memberships
            </Button>
          </div>
        </div>
        {showMedia && (
          <div className="relative overflow-hidden rounded-xl border border-white/40 shadow-lg">
            <Image
              src={imageSrc}
              alt="Serenity Spa experience"
              width={1200}
              height={900}
              className="h-[520px] w-full object-cover"
              unoptimized
            />
          </div>
        )}
      </section>
    </AuroraBackground>
  );
}
