import { z } from "zod";

/**
 * Online employment application — mirrors The Kishan Group's paper
 * Employment / Job Application, section for section.
 *
 * Deliberately NOT collected online: Social Security Number. Emailing SSNs is a
 * data-security liability; HR collects it during onboarding (Form I-9 / W-4).
 */
const t = (max = 200) => z.string().trim().max(max).optional().default("");
const yn = z.enum(["Yes", "No"]);
const ynOpt = z.enum(["Yes", "No", ""]).optional().default("");
const payType = z.enum(["Hour", "Salary", ""]).optional().default("");

export const educationEntry = z.object({
  school: t(),
  cityState: t(),
  from: t(40),
  to: t(40),
  graduated: ynOpt,
  credential: t(),
});

export const employerEntry = z.object({
  employer: t(),
  email: t(),
  phone: t(40),
  street: t(),
  cityStateZip: t(),
  startPay: t(30),
  startPayType: payType,
  endPay: t(30),
  endPayType: payType,
  title: t(),
  responsibilities: t(1500),
  from: t(40),
  to: t(40),
  reason: t(600),
});

export const referenceEntry = z.object({
  name: t(),
  relationship: t(),
  company: t(),
  title: t(),
  email: t(),
  phone: t(40),
});

export const applicationSchema = z.object({
  // Personal
  firstName: z.string().trim().min(1, "First name is required").max(80),
  middleName: t(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  street: z.string().trim().min(1, "Street address is required").max(200),
  apt: t(60),
  city: z.string().trim().min(1, "City is required").max(100),
  state: z.string().trim().min(2, "State is required").max(40),
  zip: z.string().trim().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone: z.string().trim().regex(/^[\d\s().+-]{10,20}$/, "Enter a valid phone number"),
  dateAvailable: t(40),
  desiredPay: t(30),
  desiredPayType: payType,
  position: z.string().trim().min(1, "Position is required").max(150),
  location: t(150),
  employmentType: z.enum(["Full-Time", "Part-Time", "Seasonal"], { message: "Select an employment type" }),

  // Eligibility
  eligible: yn,
  workedBefore: yn,
  workedBeforeDates: t(200),
  felony: yn,
  felonyExplain: t(1000),

  // Education
  highSchool: educationEntry,
  college: educationEntry,
  other1: educationEntry,
  other2: educationEntry,

  // Employment & references
  employers: z.array(employerEntry).max(3),
  references: z.array(referenceEntry).max(3),

  // Military
  veteran: yn,
  branch: t(),
  rank: t(),
  serviceFrom: t(40),
  serviceTo: t(40),
  discharge: t(),
  dischargeExplain: t(1000),

  // Consent & signature
  backgroundConsent: yn,
  certify: z.literal(true, { message: "You must certify that your answers are true" }),
  signature: z.string().trim().min(2, "Type your full name as your signature").max(120),
});

export type Application = z.infer<typeof applicationSchema>;

export const inquiryCategories = [
  "Hospitality partnerships",
  "Property acquisition opportunities",
  "Real estate development",
  "Commercial leasing",
  "Strategic business relationships",
  "Vendor partnerships",
  "Property-specific inquiry",
  "Career inquiry",
  "General corporate inquiry",
] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Your name is required").max(120),
  company: t(160),
  email: z.string().trim().email("Enter a valid business email").max(200),
  phone: z.string().trim().max(30).optional().default(""),
  category: z.enum(inquiryCategories, { message: "Choose an inquiry category" }),
  location: t(200),
  message: z.string().trim().min(10, "Please include a short message").max(5000),
});
export type Inquiry = z.infer<typeof inquirySchema>;
