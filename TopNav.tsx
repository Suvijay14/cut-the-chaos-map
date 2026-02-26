"use client";

import { Bell, Search, User, LogOut, Menu, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/lib/authStore";
import { useSidebar } from "@/lib/SidebarContext";
import { NotificationPanel } from "./NotificationPanel";
import type { Notification } from "@/lib/types";

interface TopNavProps {
  notifications: Notification[];
  onMarkAllRead: () => void;
  userName?: string;
  onStartFresh?: () => void;
}

export function TopNav({
  notifications,
  onMarkAllRead,
  userName = "Suvijay",
  onStartFresh,
}: TopNavProps) {
  const router = useRouter();
  const { setMobileOpen } = useSidebar();
  const { setUser, setSessionChecked } = useAuthStore();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setUser(null);
      setSessionChecked(false);
      if (typeof window !== "undefined") {
        try {
          window.localStorage.removeItem("ctc_onboarding_complete");
          window.localStorage.removeItem("cut-chaos-onboarding");
          window.localStorage.removeItem("ctc_demo_name");
        } catch {}
      }
      router.replace("/login");
    } finally {
      setLoggingOut(false);
    }
  }, [router, setUser, setSessionChecked]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (
      panelRef.current &&
      !panelRef.current.contains(e.target as Node) &&
      !(e.target as Element).closest("[data-notification-trigger]")
    ) {
      setNotificationOpen(false);
    }
  }, []);

  useEffect(() => {
    if (notificationOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [notificationOpen, handleClickOutside]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header
      className={`sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-gradient-to-r from-navy to-teal/90 px-4 transition-shadow duration-200 ${
        scrolled ? "shadow-nav-scroll" : ""
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-text-light hover:bg-white/10 transition-colors shrink-0"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        <h1 className="text-lg font-bold text-white truncate shrink-0">
          CUT THE CHAOS
        </h1>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-light/70" aria-hidden />
          <input
            type="search"
            placeholder="Search events, vendors, tasks..."
            className="w-full rounded-lg border border-white/20 bg-white/10 py-2 pl-10 pr-4 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-teal"
            aria-label="Search events, vendors, tasks"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative" ref={panelRef}>
          <button
            type="button"
            data-notification-trigger
            onClick={() => setNotificationOpen((o) => !o)}
            className="relative flex items-center justify-center w-10 h-10 rounded-lg text-text-light hover:bg-white/10 transition-colors"
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            aria-expanded={notificationOpen}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-critical text-xs font-bold text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>
          <NotificationPanel
            notifications={notifications}
            isOpen={notificationOpen}
            onClose={() => setNotificationOpen(false)}
            onMarkAllRead={onMarkAllRead}
            panelRef={panelRef}
          />
        </div>

        {onStartFresh && (
          <button
            type="button"
            onClick={onStartFresh}
            className="hidden sm:flex items-center gap-2 rounded-lg px-3 py-2 text-text-light hover:bg-white/10 transition-colors text-sm font-medium"
            title="Clear sample data and start with a blank slate"
          >
            <RefreshCw className="h-4 w-4" aria-hidden />
            <span>Start Fresh</span>
          </button>
        )}

        <div className="hidden sm:flex items-center gap-2 rounded-lg px-2 py-1.5 text-text-light">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <User className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium truncate max-w-[100px]">{userName}</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-text-light hover:bg-white/10 transition-colors text-sm font-medium disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
}
