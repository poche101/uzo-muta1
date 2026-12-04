import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Row shapes returned to the admin inbox.
export type AdminInquiry = {
  id: string;
  created_at: string;
  contact_name: string;
  contact_email: string;
  phone: string | null;
  organization: string | null;
  interest: string;
  message: string;
  preferred_date: string | null;
  child_age: number | null;
  participant_count: number | null;
  activity_preferences: string | null;
  reviewed_at?: string | null;
};

export type AdminRegistration = {
  id: string;
  created_at: string;
  guardian_name: string;
  guardian_email: string;
  guardian_phone: string | null;
  participant_name: string;
  participant_age: number;
  program: string;
  preferred_session: string | null;
  notes: string | null;
  reviewed_at?: string | null;
};

export type AdminSession = { configured: boolean; authenticated: boolean };

export const getAdminSession = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdminSession> => {
    const { hasAdminSession, isAdminConfigured } = await import("@/lib/admin-auth.server");
    return { configured: isAdminConfigured(), authenticated: await hasAdminSession() };
  },
);

export const adminSignIn = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ password: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; error: string }> => {
    const { isAdminConfigured, isLockedOut, startAdminSession, verifyPassword } =
      await import("@/lib/admin-auth.server");

    if (!isAdminConfigured()) return { ok: false, error: "Admin sign-in has not been set up yet." };
    if (isLockedOut())
      return { ok: false, error: "Too many attempts. Please wait a few minutes and try again." };
    if (!(await verifyPassword(data.password)))
      return { ok: false, error: "That password isn't right." };

    await startAdminSession();
    return { ok: true };
  });

export const adminSignOut = createServerFn({ method: "POST" }).handler(async () => {
  const { endAdminSession } = await import("@/lib/admin-auth.server");
  endAdminSession();
  return { ok: true };
});

export const listSubmissions = createServerFn({ method: "GET" }).handler(
  async (): Promise<
    | {
        ok: true;
        inquiries: AdminInquiry[];
        registrations: AdminRegistration[];
        reviewTracking: boolean;
      }
    | { ok: false; error: "unauthorized" | "failed" }
  > => {
    const { hasAdminSession } = await import("@/lib/admin-auth.server");
    if (!(await hasAdminSession())) return { ok: false, error: "unauthorized" };

    try {
      const { select, toIso } = await import("@/lib/db.server");
      const [inquiries, registrations] = await Promise.all([
        select<AdminInquiry>("SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 500"),
        select<AdminRegistration>("SELECT * FROM registrations ORDER BY created_at DESC LIMIT 500"),
      ]);

      const normalise = <T extends { created_at: string; reviewed_at?: string | null }>(
        row: T,
      ): T => ({
        ...row,
        created_at: toIso(row.created_at) ?? row.created_at,
        reviewed_at: toIso(row.reviewed_at ?? null),
      });

      return {
        ok: true,
        inquiries: inquiries.map(normalise),
        registrations: registrations.map(normalise),
        reviewTracking: true,
      };
    } catch (error) {
      console.error("Admin inbox could not load", error);
      return { ok: false, error: "failed" };
    }
  },
);

export const setReviewed = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        kind: z.enum(["inquiry", "registration"]),
        id: z.string().uuid(),
        reviewed: z.boolean(),
      })
      .parse(input),
  )
  .handler(
    async ({
      data,
    }): Promise<
      { ok: true; reviewed_at: string | null } | { ok: false; error: "unauthorized" | "failed" }
    > => {
      const { hasAdminSession } = await import("@/lib/admin-auth.server");
      if (!(await hasAdminSession())) return { ok: false, error: "unauthorized" };

      const table = data.kind === "inquiry" ? "inquiries" : "registrations";
      const reviewedAt = data.reviewed ? new Date().toISOString() : null;

      try {
        const { execute } = await import("@/lib/db.server");
        await execute(
          `UPDATE ${table} SET reviewed_at = ${data.reviewed ? "UTC_TIMESTAMP(3)" : "NULL"} WHERE id = ?`,
          [data.id],
        );
      } catch (error) {
        console.error("Reviewed flag could not be saved", error);
        return { ok: false, error: "failed" };
      }

      return { ok: true, reviewed_at: reviewedAt };
    },
  );
