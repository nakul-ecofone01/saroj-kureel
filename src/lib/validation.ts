import { z } from "zod";

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const OPTIONAL_EMAIL = z
  .string()
  .trim()
  .max(120)
  .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
    message: "सही ईमेल पता दर्ज करें / Enter a valid email address",
  })
  .optional()
  .default("");

export const grievanceSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "कृपया अपना पूरा नाम लिखें / Please enter your full name")
    .max(100),
  phone: z
    .string()
    .trim()
    .regex(INDIAN_PHONE_REGEX, "सही 10 अंकों का मोबाइल नंबर दर्ज करें / Enter a valid 10-digit Indian mobile number"),
  email: OPTIONAL_EMAIL,
  block: z.string().trim().min(1).max(60),
  villageWard: z.string().trim().max(120).optional().default(""),
  category: z.string().trim().min(1).max(60),
  description: z
    .string()
    .trim()
    .min(15, "कृपया समस्या का कम से कम 15 अक्षरों में विवरण लिखें / Please provide at least 15 characters")
    .max(2000),
  consent: z.literal(true, {
    message: "आगे बढ़ने के लिए डेटा सहमति आवश्यक है / Privacy consent is required",
  }),
  website: z.string().max(0).optional().default(""), // Honeypot anti-spam field
});

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(INDIAN_PHONE_REGEX, "सही 10 अंकों का मोबाइल नंबर दर्ज करें / Enter a valid 10-digit Indian mobile number"),
  email: OPTIONAL_EMAIL,
  block: z.string().trim().min(1).max(60),
  preferredDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "सही तिथि चुनें / Choose a valid date"),
  purpose: z.string().trim().min(10).max(800),
  consent: z.literal(true, {
    message: "आगे बढ़ने के लिए डेटा सहमति आवश्यक है / Privacy consent is required",
  }),
  website: z.string().max(0).optional().default(""),
});

export const volunteerSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(INDIAN_PHONE_REGEX, "सही 10 अंकों का मोबाइल नंबर दर्ज करें / Enter a valid 10-digit Indian mobile number"),
  email: OPTIONAL_EMAIL,
  block: z.string().trim().min(1).max(60),
  ageGroup: z.enum(["18-25", "26-35", "36-50", "50+"]),
  interestArea: z.string().trim().min(1).max(80),
  consent: z.literal(true, {
    message: "आगे बढ़ने के लिए डेटा सहमति आवश्यक है / Privacy consent is required",
  }),
  website: z.string().max(0).optional().default(""),
});

export type GrievanceInput = z.infer<typeof grievanceSchema>;
export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type VolunteerInput = z.infer<typeof volunteerSchema>;
