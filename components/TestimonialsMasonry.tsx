'use client';

import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  quote: string;
  service: string;
}

interface TestimonialsMasonryProps {
  testimonials?: Testimonial[];
}

export default function TestimonialsMasonry({
  testimonials = [
    { name: "Olivia M.", quote: "The best massage I have ever experienced. Every detail feels premium and calming.", service: "Deep Tissue Reset" },
    { name: "Sophia R.", quote: "My skin looked luminous for days after the signature facial. Truly exceptional.", service: "Radiance Facial" },
    { name: "Emma L.", quote: "From tea service to treatment quality, Serenity Spa is a complete luxury escape.", service: "Body Wrap Ritual" },
  ],
}: Partial<TestimonialsMasonryProps>) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((item, idx) => (
        <Card key={item.name + idx} className="rounded-xl border border-border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
          <div className="mb-3 flex gap-1 text-[#B76E79]">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
          </div>
          <p className="text-sm text-[#2D2D2D]/85">“{item.quote}”</p>
          <p className="mt-4 font-medium text-[#2D2D2D]">{item.name}</p>
          <p className="text-xs text-[#B76E79]">{item.service}</p>
        </Card>
      ))}
    </div>
  );
}
