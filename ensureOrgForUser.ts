import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

/**
 * Ensures the current user has an organisation and owner membership.
 * Used when an existing user (e.g. created before orgs) or a user who
 * signed up without the org-creation path hits the dashboard.
 */
export async function ensureOrgForUser(
  user: User
): Promise<{ ok: true; orgId: string } | { ok: false; error: string }> {
  const supabase = createClient();
  const { data: existing } = await supabase
    .from("org_members")
    .select("org_id")
    .eq("user_id", user.id)
    .eq("invite_status", "accepted")
    .limit(1)
    .maybeSingle();

  if (existing?.org_id) {
    return {
      ok: true,
      orgId: (existing as { org_id: string }).org_id,
    };
  }

  const name =
    (user.user_metadata?.full_name as string) ||
    (user.user_metadata?.name as string) ||
    user.email?.split("@")[0] ||
    "My";
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") +
    "-" +
    Math.random().toString(16).slice(2, 8);

  const { data: org, error: orgErr } = await supabase
    .from("organisations")
    .insert({
      name: name.trim() + "'s Agency",
      owner_id: user.id,
      slug,
    })
    .select("id")
    .single();

  if (orgErr || !org) {
    return {
      ok: false,
      error: orgErr?.message ?? "Failed to create organisation",
    };
  }

  const orgId = (org as { id: string }).id;

  const { error: memberErr } = await supabase.from("org_members").insert({
    org_id: orgId,
    user_id: user.id,
    role: "owner",
    invite_email: user.email ?? "",
    invite_status: "accepted",
    joined_at: new Date().toISOString(),
  });

  if (memberErr) {
    return { ok: false, error: memberErr.message };
  }

  await supabase.auth.updateUser({
    data: { org_id: orgId, org_role: "owner" },
  });

  return { ok: true, orgId };
}
