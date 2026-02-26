"use client";

import {
  LayoutDashboard,
  Calendar,
  Users,
  UserCog,
  DollarSign,
  FileText,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
} from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/lib/SidebarContext";
import { useOrgStore } from "@/lib/orgStore";
import type { OrgRole } from "@/lib/types";

const ALL_NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["owner", "admin", "manager", "coordinator", "viewer"] as const },
  { href: "/dashboard/events", label: "All Events", icon: Calendar, roles: ["owner", "admin", "manager", "viewer"] as const },
  { href: "/dashboard/vendors", label: "Vendors", icon: Users, roles: ["owner", "admin", "manager", "viewer"] as const },
  { href: "/dashboard/team", label: "Team Members", icon: UserCog, roles: ["owner", "admin", "manager", "viewer"] as const },
  { href: "/dashboard/budget", label: "Budget Overview", icon: DollarSign, roles: ["owner", "admin", "manager", "viewer"] as const },
  { href: "/dashboard/documents", label: "Documents", icon: FileText, roles: ["owner", "admin", "manager", "coordinator", "viewer"] as const },
  { href: "/dashboard/tasks", label: "Tasks", icon: CheckSquare, roles: ["owner", "admin", "manager", "coordinator", "viewer"] as const },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["owner", "admin", "manager", "coordinator", "viewer"] as const },
] as const;

export function Sidebar() {
  const { collapsed, toggle, mobileOpen, setMobileOpen } = useSidebar();
  const currentRole = useOrgStore((s) => s.currentRole);
  const [isOverlay, setIsOverlay] = useState(false);
  const pathname = usePathname();
  const role: OrgRole = currentRole ?? "owner";
  const navItems = ALL_NAV_ITEMS.filter((item) =>
    (item.roles as readonly OrgRole[]).includes(role)
  );

  useEffect(() => {
    const check = () => setIsOverlay(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <>
      {isOverlay && mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-full flex-col bg-navy text-text-light
          transition-[width,transform] duration-300 ease-in-out
          md:translate-x-0
          ${isOverlay ? "w-[240px]" : collapsed ? "w-[60px]" : "w-[240px]"}
          ${isOverlay ? (mobileOpen ? "translate-x-0" : "-translate-x-full") : ""}
        `}
        aria-label="Main navigation"
      >
        <div className="flex h-16 min-h-[64px] items-center justify-between border-b border-white/10 px-3">
          {(!collapsed || isOverlay) && (
            <span className="truncate text-lg font-bold text-white">
              CUT THE CHAOS
            </span>
          )}
          <div className="flex items-center gap-1 ml-auto">
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle sidebar menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={toggle}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-0.5 px-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`
                      flex items-center gap-3 rounded-lg px-3 py-2.5
                      transition-colors duration-200
                      hover:bg-white/10
                      ${isActive ? "border-l-4 border-teal bg-teal/20 text-teal" : "border-l-4 border-transparent"}
                      ${collapsed ? "justify-center px-2" : ""}
                    `}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden />
                    {!collapsed && <span>{item.label}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
