"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import PriceRow from "@/components/PriceRow";

interface ServiceItem {
  name: string;
  duration: string;
  price: string;
  description: string;
}

interface ServiceCategoryProps {
  title?: string;
  description?: string;
  items?: ServiceItem[];
  className?: string;
}

export default function ServiceCategory({
  title = "Signature Massages",
  description = "Deeply restorative massage rituals designed to release tension and calm the nervous system.",
  items = [
    { name: "Serenity Swedish", duration: "60 min", price: "$145", description: "Light to medium pressure for full-body relaxation." },
    { name: "Deep Tissue Reset", duration: "75 min", price: "$180", description: "Targeted release for chronic tension and stiffness." },
    { name: "Hot Stone Harmony", duration: "90 min", price: "$210", description: "Heated stones and oils to ease stress and improve circulation." },
  ],
  className = "",
}: Partial<ServiceCategoryProps>) {
  return (
    <Card className={cn("rounded-xl border border-border bg-white/90 p-6 shadow-sm", className)}>
      <h3 className="font-[Cormorant_Garamond] text-3xl text-[#2D2D2D]">{title}</h3>
      <p className="mt-2 text-sm text-[#2D2D2D]/70">{description}</p>
      <div className="mt-4">
        {items.map((item) => (
          <div key={item.name}>
            <PriceRow name={item.name} duration={item.duration} price={item.price} />
            <p className="pb-3 text-sm text-[#2D2D2D]/65">{item.description}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
