"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SiteContainerProps {
  children?: ReactNode;
  className?: string;
  as?: "div" | "section" | "main";
}

export default function SiteContainer({
  children = null,
  className = "",
  as = "div",
}: Partial<SiteContainerProps>) {
  const Component = as;
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-28",
        className
      )}
    >
      {children}
    </Component>
  );
}
