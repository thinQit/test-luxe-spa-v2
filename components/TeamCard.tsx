"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";

interface TeamCardProps {
  name?: string;
  role?: string;
  imageSrc?: string;
  specialties?: string[];
  credentials?: string;
  availability?: string;
}

export default function TeamCard({
  name = "Ava Laurent",
  role = "Senior Wellness Therapist",
  imageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577325/site-images/team-people/10347164.jpg",
  specialties = ["Lymphatic Drainage", "Aromatherapy", "Prenatal Massage"],
  credentials = "Licensed Massage Therapist, 10+ years",
  availability = "Tue - Sat | 10:00 AM - 6:00 PM",
}: Partial<TeamCardProps>) {
  return (
    <Card className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <Image src={imageSrc} alt={name} width={600} height={500} className="h-64 w-full rounded-lg object-cover" unoptimized />
      <h4 className="mt-4 font-[Cormorant_Garamond] text-3xl text-[#2D2D2D]">{name}</h4>
      <p className="text-sm text-[#B76E79]">{role}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {specialties.map((item) => (
          <span key={item} className="rounded-full bg-[#F8E8E8] px-3 py-1 text-xs text-[#2D2D2D]">
            {item}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#2D2D2D]/75">{credentials}</p>
      <p className="mt-1 text-sm text-[#2D2D2D]/65">{availability}</p>
    </Card>
  );
}
