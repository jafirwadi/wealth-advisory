import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(1, "Please enter your name")
  .max(100, "Name must be under 100 characters");
const email = z
  .string()
  .trim()
  .min(1, "Please enter your email address")
  .max(255, "Email must be under 255 characters")
  .email("Please enter a valid email address");
const consent = z.boolean().refine((v) => v === true, "Please confirm your consent to continue");

export const CONTACT_TOPICS = [
  "Investment management",
  "Financial planning",
  "Retirement & estate planning",
  "Tax-efficient strategies",
  "Business sale or liquidity event",
  "A second opinion",
  "Something else",
] as const;

export const contactSchema = z.object({
  name,
  email,
  topic: z.string().refine((v) => (CONTACT_TOPICS as readonly string[]).includes(v), {
    message: "Please choose a topic",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a sentence or two so we can prepare")
    .max(1500, "Message must be under 1,500 characters"),
  consent,
});

export const resourceSchema = z.object({ name, email, consent });

export const newsletterSchema = z.object({ email, consent });

export const BOOKING_TOPICS = [
  { id: "investment", label: "Investment planning", note: "Portfolio structure, risk and long-term strategy" },
  { id: "business", label: "Business sale / liquidity", note: "Preparing for, or adjusting after, a significant event" },
  { id: "retirement", label: "Retirement planning", note: "Income, timing and sustainability questions" },
  { id: "estate", label: "Estate / legacy", note: "Passing wealth on with clarity and intention" },
  { id: "second-opinion", label: "Second opinion", note: "A fresh perspective on an existing plan" },
  { id: "other", label: "Other", note: "Something that does not fit neatly above" },
] as const;

export type BookingTopicId = (typeof BOOKING_TOPICS)[number]["id"];

export const CONTACT_METHODS = ["Email", "Phone"] as const;

export const bookingDetailsSchema = z
  .object({
    name,
    email,
    phone: z
      .string()
      .trim()
      .max(30, "Phone number must be under 30 characters")
      .refine((v) => v === "" || /^[0-9+()\-.\s]{7,}$/.test(v), "Please enter a valid phone number"),
    method: z.enum(CONTACT_METHODS, { message: "Please choose a contact method" }),
    context: z.string().trim().max(600, "Please keep this under 600 characters"),
  })
  .refine((v) => v.method !== "Phone" || v.phone !== "", {
    path: ["phone"],
    message: "Please add a phone number, or choose email as your preferred method",
  });

/** Preferred start times, Eastern Time (Toronto). Requests only; not live availability. */
export const TIME_SLOTS = ["9:30 AM", "10:30 AM", "11:30 AM", "1:30 PM", "2:30 PM", "3:30 PM"] as const;

export function isWeekday(date: Date): boolean {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

/** A preferred date must be a weekday strictly after `today`. */
export function isSelectableDate(date: Date, today: Date): boolean {
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return isWeekday(date) && startOfDate.getTime() > startOfToday.getTime();
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/** Validates values against a schema and returns the first message per field. */
export function validate<T extends Record<string, unknown>>(
  schema: z.ZodType<unknown>,
  values: T,
): { ok: true } | { ok: false; errors: FieldErrors<T> } {
  const result = schema.safeParse(values);
  if (result.success) return { ok: true };
  const errors: FieldErrors<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      (errors as Record<string, string>)[key] = issue.message;
    }
  }
  return { ok: false, errors };
}
