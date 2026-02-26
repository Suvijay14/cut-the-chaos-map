"use client";

import { createContext, useContext } from "react";

export interface DemoContextValue {
  openStartFreshModal: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function useStartFreshModal(): (() => void) | undefined {
  const ctx = useContext(DemoContext);
  return ctx?.openStartFreshModal;
}

export { DemoContext };
