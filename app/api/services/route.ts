import { NextResponse } from "next/server";

const services = [
  {
    category: "Massages",
    items: [
      { id: "swedish-60", name: "Serenity Swedish Massage", durationMinutes: 60, price: 135 },
      { id: "deep-75", name: "Deep Tissue Reset", durationMinutes: 75, price: 175 },
      { id: "hotstone-90", name: "Hot Stone Calm", durationMinutes: 90, price: 210 },
      { id: "prenatal-60", name: "Prenatal Comfort Massage", durationMinutes: 60, price: 145 },
    ],
  },
  {
    category: "Facials",
    items: [
      { id: "glow-60", name: "Rose Quartz Glow Facial", durationMinutes: 60, price: 160 },
      { id: "barrier-75", name: "Calm Barrier Repair Facial", durationMinutes: 75, price: 195 },
      { id: "clarify-60", name: "Clarifying Detox Facial", durationMinutes: 60, price: 170 },
    ],
  },
  {
    category: "Body Wraps",
    items: [
      { id: "coconut-75", name: "Coconut Milk Hydration Wrap", durationMinutes: 75, price: 190 },
      { id: "seaweed-90", name: "Detox Seaweed Wrap", durationMinutes: 90, price: 225 },
    ],
  },
];

const addOns = [
  { id: "aroma", name: "Aromatherapy Upgrade", price: 15 },
  { id: "cbd", name: "CBD Relief Balm", price: 20 },
  { id: "led", name: "LED Light Therapy", price: 25 },
];

export async function GET() {
  try {
    return NextResponse.json(
      {
        success: true,
        data: { services, addOns },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to load services",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
