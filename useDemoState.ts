"use client";

import { useCallback, useEffect, useState } from "react";

const ONBOARDING_COMPLETE_KEY = "ctc_onboarding_complete";
const DEMO_SEEN_KEY = "ctc_demo_seen";
const DEMO_EXPLORING_KEY = "ctc_demo_exploring";

function getDemoSeen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DEMO_SEEN_KEY) === "true";
  } catch {
    return false;
  }
}

function getDemoExploring(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DEMO_EXPLORING_KEY) === "true";
  } catch {
    return false;
  }
}

function getOnboardingComplete(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ONBOARDING_COMPLETE_KEY) === "true";
  } catch {
    return false;
  }
}

export interface DemoState {
  showOverlay: boolean;
  isExploring: boolean;
  demoSeen: boolean;
  refreshDemoState: () => void;
}

export function useDemoState(): DemoState {
  const [demoSeen, setDemoSeen] = useState(false);
  const [demoExploring, setDemoExploring] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshDemoState = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  useEffect(() => {
    setDemoSeen(getDemoSeen());
    setDemoExploring(getDemoExploring());
    setOnboardingComplete(getOnboardingComplete());
  }, [refreshKey]);

  const showOverlay =
    onboardingComplete && !demoSeen && !demoExploring;

  return {
    showOverlay,
    isExploring: demoExploring && !demoSeen,
    demoSeen,
    refreshDemoState,
  };
}
