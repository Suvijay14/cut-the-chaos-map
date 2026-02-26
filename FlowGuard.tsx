"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/lib/authStore";

const PUBLIC_ROUTES = ["/splash", "/login", "/signup"];
const SPLASH_SEEN_KEY = "ctc_splash_seen";
const ONBOARDING_COMPLETE_KEY = "ctc_onboarding_complete";
const DEMO_USER_KEY = "ctc_demo_user";

export function FlowGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { user: storeUser, sessionChecked, setUser, setSessionChecked } = useAuthStore();

  useEffect(() => {
    let cancelled = false;
    const splashSeen = typeof window !== "undefined" ? localStorage.getItem(SPLASH_SEEN_KEY) : null;
    const demoUser = typeof window !== "undefined" && localStorage.getItem(DEMO_USER_KEY) === "true";

    async function runGuard() {
      let user = storeUser ?? null;
      if (!sessionChecked) {
        const supabase = createClient();
        const session = await supabase.auth.getSession();
        user = session?.data?.session?.user ?? null;
        if (!cancelled) {
          setUser(user);
          setSessionChecked(true);
        }
      }
      if (!user && demoUser) {
        user = { id: "demo", user_metadata: { onboarding_complete: true }, email: "" } as unknown as NonNullable<typeof user>;
      }
      const onboardingComplete =
        user?.user_metadata?.onboarding_complete === true ||
        (typeof window !== "undefined" && localStorage.getItem(ONBOARDING_COMPLETE_KEY) === "true");

      if (cancelled) return;

      const isPublic = PUBLIC_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));

      if (isPublic) {
        if (pathname === "/splash") {
          if (splashSeen === "true" && user) {
            router.replace("/dashboard");
            return;
          }
          if (splashSeen === "true" && !user) {
            router.replace("/login");
            return;
          }
        }
        setLoading(false);
        return;
      }

      if (!splashSeen) {
        router.replace("/splash");
        return;
      }
      if (!user) {
        router.replace("/login");
        return;
      }
      if (!onboardingComplete) {
        router.replace("/onboarding");
        return;
      }
      setLoading(false);
    }

    runGuard();
    return () => {
      cancelled = true;
    };
  }, [pathname, router, sessionChecked, storeUser, setUser, setSessionChecked]);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#0A0F1E] flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-[#0D9488] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
