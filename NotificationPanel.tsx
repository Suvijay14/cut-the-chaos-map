"use client";

import {
  Edit,
  AlertTriangle,
  CheckCircle,
  MessageSquare,
  X,
} from "lucide-react";
import type { Notification, NotificationType } from "@/lib/types";

const iconMap: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  assignment: Edit,
  alert: AlertTriangle,
  completion: CheckCircle,
  message: MessageSquare,
};

interface NotificationPanelProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onMarkAllRead: () => void;
  panelRef: React.RefObject<HTMLDivElement | null>;
}

export function NotificationPanel({
  notifications,
  isOpen,
  onClose,
  onMarkAllRead,
  panelRef,
}: NotificationPanelProps) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div
      ref={panelRef as React.RefObject<HTMLDivElement>}
      className="absolute right-0 top-full z-50 mt-2 w-[400px] max-h-[500px] overflow-hidden rounded-lg border border-border-light bg-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
      role="dialog"
      aria-label="Notifications"
    >
      <div className="flex items-center justify-between border-b border-border-light px-4 py-3">
        <h3 className="font-semibold text-text-primary">Notifications</h3>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-sm text-teal hover:underline focus:outline-none focus:ring-2 focus:ring-teal rounded"
            >
              Mark all as read
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 hover:bg-border-light focus:outline-none focus:ring-2 focus:ring-teal"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {notifications.slice(0, 5).map((n) => {
          const Icon = iconMap[n.type];
          return (
            <div
              key={n.id}
              className={`border-b border-border-light px-4 py-3 transition-colors hover:bg-border-light/50 ${
                !n.isRead ? "bg-[var(--unread-bg)]" : "bg-white"
              }`}
            >
              <div className="flex gap-3">
                {!n.isRead && (
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal"
                    aria-hidden
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2">
                    <Icon className="h-5 w-5 shrink-0 text-text-secondary mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-text-primary">{n.title}</p>
                      <p className="text-sm text-text-secondary mt-0.5">{n.description}</p>
                      <p className="text-xs text-text-secondary mt-1">{n.timestamp}</p>
                      <a
                        href="#"
                        className="mt-1 inline-block text-sm text-teal hover:underline focus:outline-none focus:ring-2 focus:ring-teal rounded"
                      >
                        View full notification
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {notifications.length > 5 && (
        <div className="border-t border-border-light px-4 py-2 text-center">
          <a
            href="#"
            className="text-sm text-teal hover:underline focus:outline-none focus:ring-2 focus:ring-teal rounded"
          >
            View all
          </a>
        </div>
      )}
    </div>
  );
}
