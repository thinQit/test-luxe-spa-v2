"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export default function Footer({ className = "" }: Partial<FooterProps>) {
  return (
    <footer className={cn("border-t border-[#B76E79]/20 bg-[#2D2D2D] text-[#FFF5EE]", className)}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-[Cormorant_Garamond] text-3xl text-white">Serenity Spa</h3>
          <p className="mt-3 text-sm text-[#FFF5EE]/80">
            Luxury day spa and wellness sanctuary offering elevated treatments for body, skin, and soul.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Treatments</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#FFF5EE]/80">
            <li>Signature Massages</li>
            <li>Advanced Facials</li>
            <li>Detox Body Wraps</li>
            <li>Aromatherapy Rituals</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Policies</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#FFF5EE]/80">
            <li>Cancellation Policy</li>
            <li>Privacy Policy</li>
            <li>Gift Card Terms</li>
            <li>Membership Terms</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Reserve Your Escape</h4>
          <p className="mt-3 text-sm text-[#FFF5EE]/80">
            Book your personalized spa experience with our expert therapists.
          </p>
          <Button className="mt-4 rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">
            Book Now
          </Button>
        </div>
      </div>
    </footer>
  );
}
