"use client";

const ONBOARDING_KEY = "cut-chaos-onboarding";
const EVENTS_KEY = "cut-chaos-events";
const USER_NAME_KEY = "cut-chaos-user-name";

import type { Event, OnboardingData } from "./types";

export function loadOnboarding(): OnboardingData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ONBOARDING_KEY);
    return raw ? (JSON.parse(raw) as OnboardingData) : null;
  } catch {
    return null;
  }
}

export function saveOnboarding(data: OnboardingData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ONBOARDING_KEY, JSON.stringify(data));
  } catch {}
}

export function loadEvents(): Event[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(EVENTS_KEY);
    return raw ? (JSON.parse(raw) as Event[]) : [];
  } catch {
    return [];
  }
}

export function saveEvents(events: Event[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  } catch {}
}

export function loadUserName(): string {
  if (typeof window === "undefined") return "Suvijay";
  return localStorage.getItem(USER_NAME_KEY) || "Suvijay";
}

export function saveUserName(name: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(USER_NAME_KEY, name);
  } catch {}
}

export function isOnboardingComplete(): boolean {
  return loadOnboarding() !== null;
}

export function clearOnboarding(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(ONBOARDING_KEY);
  } catch {}
}

export function clearEvents(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(EVENTS_KEY);
  } catch {}
}
