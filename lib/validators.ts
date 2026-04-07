import { z } from "zod";

export const bookingRequestSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(100),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone is required").max(30),
  serviceId: z.string().min(1, "Service is required"),
  therapist: z.string().max(100).optional().or(z.literal("")),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  preferredTime: z.string().min(1, "Preferred time is required"),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export const contactRequestSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  phone: z.string().max(30).optional().or(z.literal("")),
  topic: z.enum([
    "Treatment recommendation",
    "Memberships",
    "Gift cards",
    "Sensitive skin / allergies",
    "Other",
  ]),
  message: z.string().min(10, "Message is too short").max(2000),
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;
export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
