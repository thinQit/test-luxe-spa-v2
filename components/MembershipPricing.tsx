"use client";

import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Plan {
  name: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}

interface MembershipPricingProps {
  plans?: Plan[];
}

export default function MembershipPricing({
  plans = [
    { name: "Essential", price: "$99/mo", features: ["1 monthly treatment", "10% retail discount", "Priority booking"] },
    { name: "Elevated", price: "$179/mo", highlighted: true, features: ["2 monthly treatments", "15% retail discount", "Guest pass each quarter"] },
    { name: "Indulgence", price: "$249/mo", features: ["3 monthly treatments", "20% retail discount", "VIP event invitations"] },
  ],
}: Partial<MembershipPricingProps>) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={cn(
            "rounded-xl border p-6 shadow-sm",
            plan.highlighted ? "border-[#B76E79] bg-[#FFF5EE] shadow-md" : "border-border bg-card"
          )}
        >
          <h3 className="font-[Cormorant_Garamond] text-3xl text-[#2D2D2D]">{plan.name}</h3>
          <p className="mt-2 text-2xl font-semibold text-[#B76E79]">{plan.price}</p>
          <ul className="mt-5 space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-[#2D2D2D]/80">
                <Check className="h-4 w-4 text-[#B76E79]" /> {feature}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
