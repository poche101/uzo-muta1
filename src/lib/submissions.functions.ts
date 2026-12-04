import { createServerFn } from "@tanstack/react-start";

import { inquirySchema, registrationSchema } from "@/lib/submission-schemas";

function nullableText(value: string | undefined) {
  const cleanValue = value?.trim();
  return cleanValue ? cleanValue : null;
}

export const createInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { ok: true };

    const { execute } = await import("@/lib/db.server");
    try {
      await execute(
        `INSERT INTO inquiries
          (id, contact_name, contact_email, phone, organization, interest, message,
           preferred_date, child_age, participant_count, activity_preferences, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(3))`,
        [
          crypto.randomUUID(),
          data.contactName,
          data.contactEmail,
          nullableText(data.phone),
          nullableText(data.organization),
          data.interest,
          data.message,
          data.preferredDate || null,
          data.childAge ?? null,
          data.participantCount ?? null,
          nullableText(data.activityPreferences),
        ],
      );
    } catch (error) {
      console.error("Inquiry could not be saved", error);
      throw new Error("We couldn't save your request. Please try again.");
    }

    return { ok: true };
  });

export const createRegistration = createServerFn({ method: "POST" })
  .inputValidator((input) => registrationSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { ok: true };

    const { execute } = await import("@/lib/db.server");
    try {
      await execute(
        `INSERT INTO registrations
          (id, guardian_name, guardian_email, guardian_phone, participant_name, participant_age,
           program, preferred_session, notes, guardian_consent_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(3), UTC_TIMESTAMP(3))`,
        [
          crypto.randomUUID(),
          data.guardianName,
          data.guardianEmail,
          nullableText(data.guardianPhone),
          data.participantName,
          data.participantAge,
          data.program,
          nullableText(data.preferredSession),
          nullableText(data.notes),
        ],
      );
    } catch (error) {
      console.error("Registration could not be saved", error);
      throw new Error("We couldn't save your request. Please try again.");
    }

    return { ok: true };
  });
