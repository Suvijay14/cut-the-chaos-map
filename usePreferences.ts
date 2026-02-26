"use client";

import { useQuery } from "@tanstack/react-query";
import { loadPreferencesFromSupabase } from "@/lib/supabase/onboarding";
import type { OnboardingData } from "@/lib/types";

const QUERY_KEY = ["user-preferences"] as const;

export function usePreferences() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: loadPreferencesFromSupabase,
    staleTime: 1000 * 60 * 30, // 30 minutes — profile/preferences rarely change
    gcTime: 1000 * 60 * 60,
  });
}

export function getGreetingSubtext(preferences: OnboardingData | null | undefined): string {
  if (!preferences?.eventTypes?.length) return "Let's cut some chaos today.";
  const types = preferences.eventTypes.map((t) => t.toLowerCase());
  if (types.includes("corporate")) return "Ready to run a tight ship today?";
  if (types.includes("weddings")) return "Ready to make some magic happen?";
  if (types.includes("concerts")) return "Ready to make some noise?";
  if (types.includes("sports")) return "Ready to go for gold?";
  return "Let's cut some chaos today.";
}
