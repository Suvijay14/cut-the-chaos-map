"use client";

import {
  MapPin,
  Clock,
  Calendar,
  Users,
  DollarSign,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Event as EventType } from "@/lib/types";

interface EventCardProps {
  event: EventType;
}

function getProgressColor(percent: number) {
  if (percent < 80) return "bg-success";
  if (percent <= 95) return "bg-warning";
  return "bg-critical";
}

export function EventCard({ event }: EventCardProps) {
  const budgetPercent =
    event.budget.total > 0
      ? Math.round((event.budget.spent / event.budget.total) * 100)
      : 0;

  return (
    <article
      className="group rounded-2xl border border-transparent bg-gradient-to-br from-dark-gray to-navy p-6 text-text-light transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      aria-label={`Event: ${event.title}`}
    >
      <div className="flex items-start justify-between gap-2 mb-4">
        <h3 className="text-lg font-bold text-white truncate min-w-0">{event.title}</h3>
        <Badge status={event.status} className="shrink-0 !bg-white/10 !text-text-light" />
      </div>

      <div className="h-px bg-white/20 mb-4" aria-hidden />

      <ul className="space-y-2 mb-4">
        <li className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>{event.location}</span>
        </li>
        <li className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>{event.time}</span>
        </li>
        <li className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>{event.date}</span>
        </li>
        <li className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>
            {event.vendors.confirmed}/{event.vendors.total} confirmed
          </span>
        </li>
        <li className="flex items-center gap-2 text-sm">
          <DollarSign className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>
            €{event.budget.spent / 1000}K/€{event.budget.total / 1000}K ({budgetPercent}%)
          </span>
        </li>
        <li className="flex items-center gap-2 text-sm">
          <AlertTriangle className="h-4 w-4 shrink-0 text-teal" aria-hidden />
          <span>
            {event.alerts === 0
              ? "0 active alerts"
              : `${event.alerts} alerts`}
          </span>
        </li>
      </ul>

      {/* Budget progress bar */}
      <div className="h-2 w-full rounded-full bg-white/20 overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-300 ${getProgressColor(budgetPercent)}`}
          style={{ width: `${Math.min(budgetPercent, 100)}%` }}
          role="progressbar"
          aria-valuenow={budgetPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <div className="flex gap-2">
        <Button variant="primary" className="flex-1 py-2 text-sm">
          View Event
        </Button>
        <Button variant="secondary" className="flex-1 py-2 text-sm">
          Message Team
        </Button>
      </div>
    </article>
  );
}
