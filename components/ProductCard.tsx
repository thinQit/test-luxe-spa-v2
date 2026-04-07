"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";

interface ProductCardProps {
  name?: string;
  tag?: string;
  price?: string;
  description?: string;
  imageSrc?: string;
}

export default function ProductCard({
  name = "Rose Quartz Glow Serum",
  tag = "Best Seller",
  price = "$68",
  description = "Hydrating botanical serum for radiant, balanced skin.",
  imageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577208/site-images/beauty-salon/12304514.jpg",
}: Partial<ProductCardProps>) {
  return (
    <Card className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
      <Image src={imageSrc} alt={name} width={700} height={500} className="h-48 w-full rounded-lg object-cover" unoptimized />
      <div className="mt-4">
        <span className="rounded-full bg-[#F8E8E8] px-3 py-1 text-xs text-[#B76E79]">{tag}</span>
        <h4 className="mt-3 font-medium text-[#2D2D2D]">{name}</h4>
        <p className="mt-1 text-sm text-[#2D2D2D]/70">{description}</p>
        <p className="mt-3 font-semibold text-[#B76E79]">{price}</p>
      </div>
    </Card>
  );
}
