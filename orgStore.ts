"use client";

import { create } from "zustand";
import type { Organisation } from "@/lib/types";
import type { OrgRole } from "@/lib/types";

interface OrgStore {
  currentOrg: Organisation | null;
  currentRole: OrgRole | null;
  setCurrentOrg: (org: Organisation | null) => void;
  setCurrentRole: (role: OrgRole | null) => void;
  canViewAllEvents: () => boolean;
  canCreateEvents: () => boolean;
  canEditAnyEvent: () => boolean;
  canManageTeam: () => boolean;
  canManageBilling: () => boolean;
  canInviteMembers: () => boolean;
  canManageVendors: () => boolean;
  canViewBudget: () => boolean;
  canCompleteTasks: () => boolean;
}

function effectiveRole(role: OrgRole | null): string {
  return role ?? "owner";
}

export const useOrgStore = create<OrgStore>((set, get) => ({
  currentOrg: null,
  currentRole: null,
  setCurrentOrg: (org) => set({ currentOrg: org }),
  setCurrentRole: (role) => set({ currentRole: role }),

  canViewAllEvents: () =>
    ["owner", "admin"].includes(effectiveRole(get().currentRole)),
  canCreateEvents: () =>
    ["owner", "admin", "manager"].includes(effectiveRole(get().currentRole)),
  canEditAnyEvent: () =>
    ["owner", "admin"].includes(effectiveRole(get().currentRole)),
  canManageTeam: () =>
    ["owner", "admin"].includes(effectiveRole(get().currentRole)),
  canManageBilling: () => effectiveRole(get().currentRole) === "owner",
  canInviteMembers: () =>
    ["owner", "admin"].includes(effectiveRole(get().currentRole)),
  canManageVendors: () =>
    ["owner", "admin", "manager"].includes(effectiveRole(get().currentRole)),
  canViewBudget: () =>
    ["owner", "admin", "manager"].includes(effectiveRole(get().currentRole)),
  canCompleteTasks: () => true,
}));
