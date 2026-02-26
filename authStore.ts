"use client";

import { create } from "zustand";
import type { User } from "@supabase/supabase-js";

type AuthState = {
  user: User | null;
  sessionChecked: boolean;
  setUser: (user: User | null) => void;
  setSessionChecked: (v: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  sessionChecked: false,
  setUser: (user) => set({ user }),
  setSessionChecked: (sessionChecked) => set({ sessionChecked }),
}));
