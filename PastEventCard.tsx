"use client";

import { Calendar } from "lucide-react";
import type { Event as EventType } from "@/lib/types";

interface PastEventCardProps {
  event: EventType;
}

export function PastEventCard({ event }: PastEventCardProps) {
  return (
    <a
      href={`/dashboard/events/${event.id}`}
      className="group relative flex min-h-[140px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-dark-gray to-navy p-6 text-center transition-opacity duration-300 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2"
      aria-label={`View past event: ${event.title}`}
    >
      <Calendar
        className="absolute top-4 right-4 h-5 w-5 text-white/70"
        aria-hidden
      />
      <h3 className="text-xl font-bold text-white">{event.title}</h3>
    </a>
  );
}
