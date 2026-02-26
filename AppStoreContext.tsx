"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  loadEvents,
  loadOnboarding,
  loadUserName,
  saveEvents,
  saveUserName,
} from "./store";
import { generateSampleEvents } from "./generateSampleEvents";
import type { Event, OnboardingData } from "./types";

interface AppState {
  events: Event[];
  pastEvents: Event[];
  userName: string;
  onboardingData: OnboardingData | null;
  addEvent: (event: Omit<Event, "id">) => void;
  clearEvents: () => void;
  setUserName: (name: string) => void;
  setEventsFromOnboarding: (data: OnboardingData) => void;
  hydrateFromStorage: () => void;
}

const AppStoreContext = createContext<AppState | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [pastEvents] = useState<Event[]>([]);
  const [userName, setUserNameState] = useState("Suvijay");
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setEvents(loadEvents());
    setUserNameState(loadUserName());
    setOnboardingData(loadOnboarding());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveEvents(events);
  }, [events, hydrated]);

  const addEvent = useCallback((event: Omit<Event, "id">) => {
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).slice(2, 11),
    };
    setEvents((prev) => [...prev, newEvent]);
  }, []);

  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  const setUserName = useCallback((name: string) => {
    setUserNameState(name);
    saveUserName(name);
  }, []);

  const setEventsFromOnboarding = useCallback((data: OnboardingData) => {
    const generated = generateSampleEvents(data);
    setEvents(generated);
    saveEvents(generated);
  }, []);

  const hydrateFromStorage = useCallback(() => {
    setEvents(loadEvents());
    setUserNameState(loadUserName());
    setOnboardingData(loadOnboarding());
  }, []);

  if (!hydrated) {
    return null;
  }

  return (
    <AppStoreContext.Provider
      value={{
        events,
        pastEvents,
        userName,
        onboardingData,
        addEvent,
        clearEvents,
        setUserName,
        setEventsFromOnboarding,
        hydrateFromStorage,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}
