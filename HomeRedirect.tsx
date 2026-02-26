"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isOnboardingComplete } from "@/lib/store";

export function HomeRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (isOnboardingComplete()) {
      router.replace("/dashboard");
    } else {
      router.replace("/onboarding");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-light-bg p-8">
      <p className="text-text-secondary">Redirecting...</p>
    </div>
  );
}
