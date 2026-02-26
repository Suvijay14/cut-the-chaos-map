"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { useOrgStore } from "@/lib/orgStore";
import type { Document } from "@/lib/types";

export function useDocuments() {
  const currentOrg = useOrgStore((s) => s.currentOrg);
  return useQuery({
    queryKey: ["documents", currentOrg?.id],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("documents")
        .select("*")
        .eq("org_id", currentOrg!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Document[];
    },
    enabled: !!currentOrg?.id,
    staleTime: 1000 * 60 * 5,
  });
}
