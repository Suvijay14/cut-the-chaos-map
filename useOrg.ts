"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/lib/authStore";
import { useOrgStore } from "@/lib/orgStore";
import type { Organisation } from "@/lib/types";
import type { OrgRole } from "@/lib/types";

interface OrgRow {
  role: string;
  invite_status: string;
  organisations: Organisation | null;
}

export function useOrg() {
  const user = useAuthStore((s) => s.user);
  const setCurrentOrg = useOrgStore((s) => s.setCurrentOrg);
  const setCurrentRole = useOrgStore((s) => s.setCurrentRole);

  return useQuery({
    queryKey: ["org", user?.id],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("org_members")
        .select(
          `
          role,
          invite_status,
          organisations (
            id, name, slug, logo_url, plan, owner_id, max_members, created_at, updated_at
          )
        `
        )
        .eq("user_id", user!.id)
        .eq("invite_status", "accepted")
        .limit(1)
        .maybeSingle();

      if (error) throw error;

      const row = data as OrgRow | null;
      if (!row?.organisations) {
        setCurrentOrg(null);
        setCurrentRole(null);
        return { org: null, role: null };
      }

      const org = row.organisations as Organisation;
      const role = row.role as OrgRole;
      setCurrentOrg(org);
      setCurrentRole(role);
      return { org, role };
    },
    enabled: !!user?.id,
    staleTime: 1000 * 60 * 10,
  });
}
