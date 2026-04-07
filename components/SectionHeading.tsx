"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title?: string;
  subtitle?: string;
  centered?: boolean;
  showDivider?: boolean;
  className?: string;
}

export default function SectionHeading({
  title = "Section Title",
  subtitle = "Elegant subheadline text for this section.",
  centered = true,
  showDivider = true,
  className = "",
}: Partial<SectionHeadingProps>) {
  return (
    <div className={cn(centered ? "text-center" : "text-left", className)}>
      <h2 className="font-[Cormorant_Garamond] text-4xl text-[#2D2D2D] md:text-5xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-[#2D2D2D]/75">{subtitle}</p>
      {showDivider && <div className="mx-auto mt-6 h-px w-28 bg-[#B76E79]/40" />}
    </div>
  );
}
