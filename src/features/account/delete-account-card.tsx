"use client";

import { useActionState, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { deleteOwnAccount, type DeleteAccountState } from "./actions";

const WHAT_GOES: Record<string, string> = {
  institute_admin:
    "This permanently deletes your centre and everything in it: students, parents' details, fees, payments, attendance, tests, certificates, staff logins and uploaded photos.",
  org_admin:
    "This permanently deletes your head office and its logins. The centres under it keep their own accounts and data.",
  teacher: "This permanently deletes your login. The centre's data stays with the centre.",
};

/** Self-service account deletion — required by Google Play. See ./actions.ts. */
export function DeleteAccountCard({ role }: { role: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<DeleteAccountState, FormData>(deleteOwnAccount, undefined);

  useEffect(() => {
    if (state?.done) window.location.href = "/login";
  }, [state?.done]);

  return (
    <Card className="border-destructive/40">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-destructive">
          <Trash2 className="size-4" /> Delete my account
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{WHAT_GOES[role] ?? WHAT_GOES.teacher} This cannot be undone.</p>
        {!open ? (
          <Button type="button" variant="outline" className="border-destructive text-destructive" onClick={() => setOpen(true)}>
            Delete my account…
          </Button>
        ) : (
          <form action={action} className="grid gap-4 sm:grid-cols-2" autoComplete="off">
            <div className="space-y-1.5">
              <Label htmlFor="delete-password">Your password</Label>
              <Input id="delete-password" name="password" type="password" required autoComplete="current-password" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="delete-confirm">Type DELETE to confirm</Label>
              <Input id="delete-confirm" name="confirm" required autoComplete="off" placeholder="DELETE" />
            </div>
            {state?.error && <p className="text-sm text-destructive sm:col-span-2">{state.error}</p>}
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit" disabled={pending} className="bg-destructive text-white hover:bg-destructive/90">
                {pending ? "Deleting…" : "Delete permanently"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={pending}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
