import { NextResponse } from "next/server";

const therapists = [
  {
    id: "ava-chen",
    name: "Ava Chen, LMT",
    role: "Lead Massage Therapist",
    specialties: ["Deep tissue", "Myofascial release", "Neck & shoulder tension"],
    availability: "Mon, Wed, Fri • 10am–6pm",
  },
  {
    id: "sofia-martinez",
    name: "Sofia Martinez, LE",
    role: "Senior Esthetician",
    specialties: ["Barrier repair", "Sensitive skin", "LED therapy"],
    availability: "Tue, Thu • 12pm–8pm • Sat 9am–3pm",
  },
  {
    id: "nina-patel",
    name: "Nina Patel, LMT",
    role: "Massage Therapist",
    specialties: ["Swedish relaxation", "Hot stone", "Prenatal massage"],
    availability: "Tue, Thu • 10am–6pm • Sun 10am–4pm",
  },
  {
    id: "grace-kim",
    name: "Grace Kim, LE",
    role: "Esthetician",
    specialties: ["Clarifying treatments", "Extractions", "Texture smoothing"],
    availability: "Mon, Wed • 12pm–8pm • Fri 10am–4pm",
  },
];

export async function GET() {
  try {
    return NextResponse.json(
      {
        success: true,
        data: therapists,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to load therapists",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
