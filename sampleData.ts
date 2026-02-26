import type { Event, Notification } from "./types";

/** 3 ongoing events + 6 past events as per spec */
export const ongoingEvents: Event[] = [
  {
    id: "1",
    title: "Tech Summit 2026",
    location: "in defense",
    time: "16:00",
    date: "04/18/26",
    emoji: "🏢",
    status: "on-track",
    vendors: { confirmed: 10, total: 10 },
    budget: { spent: 45000, total: 50000 },
    alerts: 0,
    isPast: false,
  },
  {
    id: "2",
    title: "Product Launch",
    location: "downtown",
    time: "14:30",
    date: "04/20/26",
    emoji: "💼",
    status: "on-track",
    vendors: { confirmed: 8, total: 10 },
    budget: { spent: 38000, total: 40000 },
    alerts: 2,
    isPast: false,
  },
  {
    id: "3",
    title: "Annual Conference",
    location: "convention center",
    time: "09:00",
    date: "04/22/26",
    emoji: "🎤",
    status: "at-risk",
    vendors: { confirmed: 10, total: 10 },
    budget: { spent: 74000, total: 75000 },
    alerts: 1,
    isPast: false,
  },
];

export const pastEvents: Event[] = [
  { id: "p1", title: "Winter Gala 2025", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
  { id: "p2", title: "Summer Festival", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
  { id: "p3", title: "Corporate Retreat", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
  { id: "p4", title: "Charity Ball", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
  { id: "p5", title: "Tech Meetup", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
  { id: "p6", title: "Networking Event", location: "", time: "", date: "", emoji: "", status: "on-track", vendors: { confirmed: 0, total: 0 }, budget: { spent: 0, total: 0 }, alerts: 0, isPast: true },
];

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "assignment",
    title: "Assignment Submission",
    description:
      "You have submitted your assignment submission for Value Mapping: The Evides case",
    timestamp: "4 days 15 hours ago",
    isRead: false,
  },
  {
    id: "n2",
    type: "alert",
    title: "Budget Alert",
    description: "Tech Summit 2026: Catering vendor 15% over budget",
    timestamp: "2 hours ago",
    isRead: false,
    eventId: "1",
  },
  {
    id: "n3",
    type: "completion",
    title: "Task Completed",
    description:
      "Sarah marked 'Send invitations' as complete for Product Launch",
    timestamp: "5 hours ago",
    isRead: false,
    eventId: "2",
  },
  {
    id: "n4",
    type: "message",
    title: "New Message",
    description:
      "John posted in Annual Conference team chat: 'AV setup confirmed'",
    timestamp: "1 day ago",
    isRead: true,
    eventId: "3",
  },
];

/** Quick stats for dashboard */
export const quickStats = {
  activeEvents: 3,
  criticalAlerts: 2,
  totalBudget: 157000,
  vendorsCount: 28,
};

/** Demo overlay: local-only sample data (never saved to Supabase) */
export const SAMPLE_DASHBOARD_DATA = {
  stats: {
    activeEvents: 4,
    criticalAlerts: 2,
    totalBudget: 185000,
    vendorCount: 34,
  },
  events: [
    { id: "sample-1", name: "Tech Summit 2026", location: "Paris Convention Center", event_date: "2026-04-18T16:00:00", status: "on_track", budget: 50000, spent: 45000, vendor_count: 10, confirmed_vendors: 10, alerts: 0 },
    { id: "sample-2", name: "Product Launch Paris", location: "Le Marais Showroom", event_date: "2026-04-20T14:30:00", status: "on_track", budget: 40000, spent: 38000, vendor_count: 10, confirmed_vendors: 8, alerts: 2 },
    { id: "sample-3", name: "Annual Conference", location: "Palais des Congrès", event_date: "2026-04-22T09:00:00", status: "at_risk", budget: 75000, spent: 74000, vendor_count: 10, confirmed_vendors: 10, alerts: 1 },
    { id: "sample-4", name: "Team Offsite Q2", location: "Château de Fontainebleau", event_date: "2026-05-10T10:00:00", status: "on_track", budget: 20000, spent: 8000, vendor_count: 6, confirmed_vendors: 4, alerts: 0 },
  ],
} as const;

export interface SampleVendor {
  id: string;
  name: string;
  email: string;
  eventId: string;
  status: string;
  category: string;
}

export const SAMPLE_VENDORS: SampleVendor[] = [
  { id: "sv-1", name: "Paris Catering Co", email: "contact@pariscatering.fr", eventId: "sample-1", status: "confirmed", category: "Catering" },
  { id: "sv-2", name: "AV Solutions France", email: "hello@avsolutions.fr", eventId: "sample-1", status: "confirmed", category: "AV" },
  { id: "sv-3", name: "Le Marais Venues", email: "events@lemarais.fr", eventId: "sample-2", status: "confirmed", category: "Venue" },
  { id: "sv-4", name: "Print & Design", email: "print@design.fr", eventId: "sample-2", status: "pending", category: "Print" },
  { id: "sv-5", name: "Palais Congrès", email: "events@palais.fr", eventId: "sample-3", status: "confirmed", category: "Venue" },
  { id: "sv-6", name: "Château Events", email: "events@chateau.fr", eventId: "sample-4", status: "confirmed", category: "Venue" },
  { id: "sv-7", name: "Team Building Pro", email: "info@teambuilding.fr", eventId: "sample-4", status: "pending", category: "Activities" },
  { id: "sv-8", name: "Security Plus", email: "contact@securityplus.fr", eventId: "sample-3", status: "confirmed", category: "Security" },
];

function parseEventDate(iso: string): { date: string; time: string } {
  try {
    const d = new Date(iso);
    const date = d.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "2-digit" });
    const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
    return { date, time };
  } catch {
    return { date: "", time: "" };
  }
}

function mapStatus(s: string): "on-track" | "at-risk" | "critical" {
  if (s === "at_risk") return "at-risk";
  if (s === "critical") return "critical";
  return "on-track";
}

export function getSampleDataForDashboard(): {
  ongoingEvents: Event[];
  pastEvents: Event[];
  stats: { eventCount: number; alertCount: number; totalBudget: number; vendorCount: number };
} {
  const events: Event[] = SAMPLE_DASHBOARD_DATA.events.map((e) => {
    const { date, time } = parseEventDate(e.event_date);
    return {
      id: e.id,
      title: e.name,
      location: e.location,
      time,
      date,
      emoji: "",
      status: mapStatus(e.status),
      vendors: { confirmed: e.confirmed_vendors, total: e.vendor_count },
      budget: { spent: e.spent, total: e.budget },
      alerts: e.alerts,
      isPast: false,
    };
  });
  return {
    ongoingEvents: events,
    pastEvents: [],
    stats: {
      eventCount: SAMPLE_DASHBOARD_DATA.stats.activeEvents,
      alertCount: SAMPLE_DASHBOARD_DATA.stats.criticalAlerts,
      totalBudget: SAMPLE_DASHBOARD_DATA.stats.totalBudget,
      vendorCount: SAMPLE_DASHBOARD_DATA.stats.vendorCount,
    },
  };
}
