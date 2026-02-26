"use client";

import { Plus } from "lucide-react";

interface AddEventCardProps {
  onClick: () => void;
}

export function AddEventCard({ onClick }: AddEventCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-teal bg-transparent text-teal transition-all duration-300 hover:border-teal hover:bg-teal/5 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2"
      aria-label="Add new event"
    >
      <Plus className="h-12 w-12" aria-hidden />
      <span className="text-lg font-medium">Add Event</span>
    </button>
  );
}
