import { z } from "zod";

import { programNames } from "@/lib/site-data";

export const inquiryInterests = [
  "General question",
  "Program question",
  "School or community partnership",
  "Birthday party",
] as const;

const optionalText = (limit: number) => z.string().trim().max(limit).optional();

export const inquirySchema = z
  .object({
    contactName: z.string().trim().min(2, "Enter your name.").max(120),
    contactEmail: z.string().trim().email("Enter a valid email address.").max(254),
    phone: optionalText(40),
    organization: optionalText(160),
    interest: z.enum(inquiryInterests),
    message: z.string().trim().min(10, "Please add a little more detail.").max(3000),
    preferredDate: optionalText(30),
    childAge: z.number().int().nonnegative().optional(),
    participantCount: z.number().int().positive().optional(),
    activityPreferences: optionalText(500),
    website: z.string().max(200).optional(),
  })
  .superRefine((data, context) => {
    if (data.interest !== "Birthday party") return;
    if (!data.preferredDate) {
      context.addIssue({ code: "custom", path: ["preferredDate"], message: "Choose a preferred date." });
    }
    if (data.childAge === undefined) {
      context.addIssue({ code: "custom", path: ["childAge"], message: "Enter the child's age." });
    }
    if (data.participantCount === undefined) {
      context.addIssue({ code: "custom", path: ["participantCount"], message: "Enter the expected number of participants." });
    }
  });

export const registrationSchema = z.object({
  guardianName: z.string().trim().min(2, "Enter the parent or guardian's name.").max(120),
  guardianEmail: z.string().trim().email("Enter a valid email address.").max(254),
  guardianPhone: optionalText(40),
  participantName: z.string().trim().min(1, "Enter the child's first name.").max(80),
  participantAge: z.number().int().nonnegative("Enter the age in whole years."),
  program: z.enum(programNames),
  preferredSession: optionalText(160),
  notes: optionalText(2000),
  guardianConsent: z.literal(true, "A parent or guardian must agree before submitting."),
  website: z.string().max(200).optional(),
});

export type InquirySubmission = z.infer<typeof inquirySchema>;
export type RegistrationSubmission = z.infer<typeof registrationSchema>;