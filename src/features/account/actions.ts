"use server";

import { list, del } from "@vercel/blob";
import { eq } from "drizzle-orm";
import { signOut as nextSignOut } from "@/auth";
import { db } from "@/lib/db";
import { institutes, organizations, users } from "@/lib/db/schema";
import { getCurrentProfile } from "@/lib/auth";
import { verifyPassword } from "@/lib/auth/password";
import { DEMO_INSTITUTE_IDS } from "@/lib/demo-tenant";

export type DeleteAccountState = { error?: string; done?: boolean } | undefined;

/**
 * The signed-in person deletes their own EduFlow account.
 *
 * Google Play requires an app that lets people create an account to let them
 * delete it from inside the app as well (plus a web page — /delete-account).
 *
 * WHAT GOES:
 *  - A centre owner: the whole centre. Every table that holds centre data is
 *    `onDelete: cascade` on institutes (students, fees, payments, attendance,
 *    staff logins, …), so one delete removes all of it, and the centre's
 *    uploaded images (stored under `<instituteId>/` in Vercel Blob) go too.
 *  - A head-office (franchise) owner: their head office and its logins. The
 *    centres under it belong to their own owners and are kept, unlinked.
 *  - A teacher or staff login: only that login.
 *
 * The password again, and the word DELETE typed out: a session alone is not
 * enough for something that cannot be undone. Demo centres and the super
 * admin are refused.
 */
export async function deleteOwnAccount(_prev: DeleteAccountState, formData: FormData): Promise<DeleteAccountState> {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "You are not signed in" };
  if (profile.role === "super_admin") return { error: "The platform admin account cannot be deleted here." };

  if (String(formData.get("confirm") ?? "").trim() !== "DELETE") {
    return { error: "Type DELETE in capitals to confirm." };
  }

  const user = await db.query.users.findFirst({ where: eq(users.id, profile.id) });
  if (!user) return { error: "Account not found" };
  if (!user.passwordHash || !(await verifyPassword(String(formData.get("password") ?? ""), user.passwordHash))) {
    return { error: "Password is incorrect" };
  }

  if (profile.role === "institute_admin" && profile.institute_id) {
    const instituteId = profile.institute_id;
    if (DEMO_INSTITUTE_IDS.includes(instituteId)) return { error: "The demo centre cannot be deleted." };
    await db.delete(institutes).where(eq(institutes.id, instituteId));
    await deleteCentreFiles(instituteId);
  } else if (profile.role === "org_admin" && profile.organization_id) {
    await db.delete(organizations).where(eq(organizations.id, profile.organization_id));
  } else {
    await db.delete(users).where(eq(users.id, profile.id));
  }

  await nextSignOut({ redirect: false });
  return { done: true };
}

/** Best effort: the rows are already gone, so a failure here must not undo the delete. */
async function deleteCentreFiles(instituteId: string) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: `${instituteId}/`, cursor, limit: 1000 });
      if (page.blobs.length) await del(page.blobs.map((b) => b.url));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  } catch (e) {
    console.error("delete-account: could not remove centre files", instituteId, e);
  }
}
