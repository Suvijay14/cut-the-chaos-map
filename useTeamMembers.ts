"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { useOrgStore } from "@/lib/orgStore";
import type { TeamMember } from "@/lib/types";

export function useTeamMembers() {
  const currentOrg = useOrgStore((s) => s.currentOrg);
  return useQuery({
    queryKey: ["team_members", currentOrg?.id],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .eq("org_id", currentOrg!.id)
        .order("name", { ascending: true });
      if (error) throw error;
      return data as TeamMember[];
    },
    enabled: !!currentOrg?.id,
    staleTime: 1000 * 60 * 5,
  });
}
