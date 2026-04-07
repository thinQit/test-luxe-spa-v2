"use client";

import { cn } from "@/lib/utils";

interface PriceRowProps {
  name?: string;
  duration?: string;
  price?: string;
  className?: string;
}

export default function PriceRow({
  name = "Custom Treatment",
  duration = "60 min",
  price = "$120",
  className = "",
}: Partial<PriceRowProps>) {
  return (
    <div className={cn("flex items-center justify-between py-3 border-b border-[#B76E79]/15", className)}>
      <div>
        <p className="font-medium text-[#2D2D2D]">{name}</p>
        <p className="text-sm text-[#2D2D2D]/60">{duration}</p>
      </div>
      <p className="font-semibold text-[#B76E79]">{price}</p>
    </div>
  );
}
