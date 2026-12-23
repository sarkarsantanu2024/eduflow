import { getOrgOverview } from "@/features/org/actions";
import { OrgConsole } from "@/features/org/org-console";
import { ChangePasswordCard } from "@/features/auth/change-password-card";
import { DeleteAccountCard } from "@/features/account/delete-account-card";

export const dynamic = "force-dynamic";

export default async function OrgPage() {
  const overview = await getOrgOverview();
  return (
    <div className="space-y-6">
      <OrgConsole overview={overview} />
      <ChangePasswordCard />
      {/* Delete the head office account — required by Google Play. */}
      <DeleteAccountCard role="org_admin" />
    </div>
  );
}
