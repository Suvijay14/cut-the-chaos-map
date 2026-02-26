"use client";

import { useState } from "react";
import { EventCard } from "./EventCard";
import { AddEventCard } from "./AddEventCard";
import { PastEventCard } from "./PastEventCard";
import type { Event as EventType } from "@/lib/types";

interface EventsGridProps {
  ongoingEvents: EventType[];
  pastEvents: EventType[];
  onAddEvent: () => void;
}

const sortOptions = ["Most Urgent", "Date", "Name", "Budget"] as const;

export function EventsGrid({
  ongoingEvents,
  pastEvents,
  onAddEvent,
}: EventsGridProps) {
  const [filter, setFilter] = useState<"All" | "Critical" | "This Week">("All");
  const [sort, setSort] = useState<string>("Most Urgent");

  return (
    <div className="space-y-10">
      {/* Ongoing events */}
      <section aria-labelledby="ongoing-events-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2
            id="ongoing-events-heading"
            className="text-xl font-bold text-text-primary"
          >
            Ongoing events
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg border border-border-light bg-white p-1">
              {(["All", "Critical", "This Week"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    filter === tab
                      ? "bg-teal text-white"
                      : "text-text-secondary hover:bg-border-light"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-ongoing" className="text-sm text-text-secondary">
                Sort:
              </label>
              <select
                id="sort-ongoing"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
              >
                {sortOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ongoingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
          <AddEventCard onClick={onAddEvent} />
        </div>
        {ongoingEvents.length === 0 && (
          <p className="text-center text-text-secondary text-sm mt-4">
            Ready to add your first event!
          </p>
        )}
      </section>

      {/* Past events */}
      <section aria-labelledby="past-events-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2
            id="past-events-heading"
            className="text-xl font-bold text-text-primary"
          >
            Past Events
          </h2>
          <a
            href="/dashboard/events?past=1"
            className="text-teal font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-teal rounded"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pastEvents.map((event) => (
            <PastEventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
