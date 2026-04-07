import { NextResponse } from "next/server";
import { bookingRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid booking request",
          issues: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const confirmationId = `BK-${Date.now().toString().slice(-8)}`;

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you—your request is in. Our concierge will confirm your appointment by email within 1 business day (often sooner).",
        data: {
          confirmationId,
          submittedAt: new Date().toISOString(),
          request: parsed.data,
          status: "pending_confirmation",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit booking request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
