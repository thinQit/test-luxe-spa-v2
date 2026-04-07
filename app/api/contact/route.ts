import { NextResponse } from "next/server";
import { contactRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid contact request",
          issues: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thanks for reaching out. Our concierge team will reply within 1 business day.",
        data: {
          submittedAt: new Date().toISOString(),
          inquiry: parsed.data,
          status: "received",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit contact request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
