'use client';

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, Sparkles, X } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  logoText?: string;
  links?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function Navbar({
  logoText = "Serenity Spa",
  links = [
    { label: "Treatments", href: "#treatments" },
    { label: "Memberships", href: "#memberships" },
    { label: "Therapists", href: "#team" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  ctaLabel = "Book Appointment",
  ctaHref = "#booking",
}: Partial<NavbarProps>) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        solid
          ? "bg-[#FFF5EE]/95 backdrop-blur border-b border-[#B76E79]/20 shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-semibold text-[#2D2D2D]">
          <Sparkles className="h-5 w-5 text-[#B76E79]" />
          <span className="font-[Cormorant_Garamond] text-2xl">{logoText}</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2D2D2D]/90">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-[#B76E79] transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button asChild className="rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#2D2D2D]"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[#B76E79]/20 bg-[#FFF5EE] px-4 py-4">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-[#2D2D2D]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-4 w-full rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      )}
    </header>
  );
}
