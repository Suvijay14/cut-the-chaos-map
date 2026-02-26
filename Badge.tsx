"use client";

import type { EventStatus } from "@/lib/types";

interface BadgeProps {
  status: EventStatus;
  className?: string;
}

const statusConfig: Record<
  EventStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  "on-track": {
    label: "ON TRACK",
    bg: "bg-success/20",
    text: "text-success",
    dot: "bg-success",
  },
  "at-risk": {
    label: "AT RISK",
    bg: "bg-warning/20",
    text: "text-warning",
    dot: "bg-warning",
  },
  critical: {
    label: "CRITICAL",
    bg: "bg-critical/20",
    text: "text-critical",
    dot: "bg-critical",
  },
};

export function Badge({ status, className = "" }: BadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${config.bg} ${config.text} ${className}`}
      role="status"
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}
