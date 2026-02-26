"use client";

import { useState, useCallback } from "react";
import { X, MapPin, Calendar, Clock, DollarSign, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Event } from "@/lib/types";

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateEvent: (event: Omit<Event, "id">) => void;
}

function formatDateForDisplay(date: Date): string {
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${m}/${day}/${y}`;
}

const initialForm = {
  name: "",
  location: "",
  date: "",
  time: "",
  budget: "",
  vendors: "",
};

export function AddEventModal({
  isOpen,
  onClose,
  onCreateEvent,
}: AddEventModalProps) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }, []);

  const validate = useCallback((): boolean => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Event name is required";
    if (!form.location.trim()) next.location = "Location is required";
    if (!form.date) next.date = "Date is required";
    if (!form.time) next.time = "Time is required";
    const budgetNum = Number(form.budget);
    if (form.budget === "" || isNaN(budgetNum) || budgetNum <= 0) {
      next.budget = "Budget must be greater than 0";
    }
    if (form.date) {
      const [y, m, d] = form.date.split("-").map(Number);
      const chosen = new Date(y, m - 1, d);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) next.date = "Date cannot be in the past";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [form]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      const budgetNum = Math.round(Number(form.budget));
      const vendorsNum = form.vendors === "" ? 0 : Math.max(0, parseInt(form.vendors, 10) || 0);
      const [y, m, d] = form.date.split("-").map(Number);
      const dateStr = formatDateForDisplay(new Date(y, m - 1, d));
      const newEvent: Omit<Event, "id"> = {
        title: form.name.trim(),
        location: form.location.trim(),
        date: dateStr,
        time: form.time,
        emoji: "",
        status: "on-track",
        vendors: { confirmed: 0, total: vendorsNum },
        budget: { spent: 0, total: budgetNum },
        alerts: 0,
        isPast: false,
      };
      onCreateEvent(newEvent);
      setForm(initialForm);
      setErrors({});
      onClose();
    },
    [form, validate, onCreateEvent, onClose]
  );

  const handleClose = useCallback(() => {
    setForm(initialForm);
    setErrors({});
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-event-title"
    >
      <div
        className="w-full max-w-[500px] max-h-[80vh] overflow-y-auto rounded-2xl border border-border-light bg-white shadow-xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-light px-6 py-4 sticky top-0 bg-white">
          <h2 id="add-event-title" className="text-lg font-semibold text-text-primary">
            Add New Event
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded p-1 hover:bg-border-light focus:outline-none focus:ring-2 focus:ring-teal"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="event-name" className="block text-sm font-medium text-text-primary mb-1">
              Event Name *
            </label>
            <input
              id="event-name"
              type="text"
              placeholder="e.g., Corporate Conference 2026"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className="w-full rounded-lg border border-border-light px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
            />
            {errors.name && <p className="text-sm text-critical mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="event-location" className="block text-sm font-medium text-text-primary mb-1">
              Location *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <input
                id="event-location"
                type="text"
                placeholder="e.g., Convention Center"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="w-full rounded-lg border border-border-light pl-10 pr-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>
            {errors.location && <p className="text-sm text-critical mt-1">{errors.location}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="event-date" className="block text-sm font-medium text-text-primary mb-1">
                Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  id="event-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  className="w-full rounded-lg border border-border-light pl-10 pr-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
                />
              </div>
              {errors.date && <p className="text-sm text-critical mt-1">{errors.date}</p>}
            </div>
            <div>
              <label htmlFor="event-time" className="block text-sm font-medium text-text-primary mb-1">
                Time *
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  id="event-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                  className="w-full rounded-lg border border-border-light pl-10 pr-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
                />
              </div>
              {errors.time && <p className="text-sm text-critical mt-1">{errors.time}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="event-budget" className="block text-sm font-medium text-text-primary mb-1">
              Budget (EUR) *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <input
                id="event-budget"
                type="number"
                min="1"
                placeholder="50000"
                value={form.budget}
                onChange={(e) => update("budget", e.target.value)}
                className="w-full rounded-lg border border-border-light pl-10 pr-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm">EUR</span>
            </div>
            {errors.budget && <p className="text-sm text-critical mt-1">{errors.budget}</p>}
          </div>
          <div>
            <label htmlFor="event-vendors" className="block text-sm font-medium text-text-primary mb-1">
              Number of Vendors
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <input
                id="event-vendors"
                type="number"
                min="0"
                placeholder="10"
                value={form.vendors}
                onChange={(e) => update("vendors", e.target.value)}
                className="w-full rounded-lg border border-border-light pl-10 pr-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Event
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
