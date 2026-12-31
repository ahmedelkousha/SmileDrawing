import { z } from "zod";

const phonePattern = /^\+?[0-9\s\-()]{8,18}$/;

const phoneField = z
  .string()
  .trim()
  .regex(phonePattern, { message: "phone" });

const futureDateField = z
  .string()
  .trim()
  .min(1, { message: "required" })
  .refine((value) => !Number.isNaN(Date.parse(value)), { message: "date" })
  .refine(
    (value) => {
      const chosen = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen.getTime() >= today.getTime();
    },
    { message: "datePast" },
  );

export const bookingSchema = z.object({
  name: z.string().trim().min(2, { message: "name" }).max(80, { message: "name" }),
  phone: phoneField,
  service: z.string().trim().min(1, { message: "service" }),
  doctor: z.string().trim().optional().default(""),
  date: futureDateField,
  time: z.enum(["afternoon", "evening", "flexible"]),
  notes: z.string().trim().max(600, { message: "notes" }).optional().default(""),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingValues = z.output<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, { message: "name" }).max(80, { message: "name" }),
  phone: phoneField,
  subject: z.string().trim().min(2, { message: "subject" }).max(120, { message: "subject" }),
  message: z.string().trim().min(5, { message: "message" }).max(1200, { message: "message" }),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

/** Error codes returned by the schemas, mapped to localized copy in the forms. */
export type FormErrorCode =
  | "name"
  | "phone"
  | "service"
  | "date"
  | "datePast"
  | "required"
  | "notes"
  | "subject"
  | "message";

export function firstErrorCode(error: z.ZodError): FormErrorCode {
  const code = error.issues[0]?.message;
  return (code as FormErrorCode) || "required";
}

export function collectFieldErrors(error: z.ZodError) {
  const errors: Record<string, FormErrorCode> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && !errors[key]) errors[key] = issue.message as FormErrorCode;
  }
  return errors;
}
