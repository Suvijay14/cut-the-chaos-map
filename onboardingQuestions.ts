import type { LucideIcon } from "lucide-react";

export type QuestionId =
  | "companyType"
  | "eventTypes"
  | "teamSize"
  | "eventsPerYear"
  | "simultaneousEvents"
  | "eventSize"
  | "budgetRange"
  | "biggestChallenge"
  | "currentTools"
  | "currentSoftware"
  | "urgency"
  | "nextEventDate"
  | "primaryGoal"
  | "teamInvites"
  | "confirm";

export interface Option {
  value: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
}

export interface QuestionStep {
  id: QuestionId;
  title: string;
  subtitle?: string;
  type: "single" | "multi" | "text" | "date" | "team" | "confirm";
  options?: Option[];
  columns?: 2 | 3;
  showIf?: (data: Record<string, unknown>) => boolean;
  placeholder?: string;
  privacyNote?: string;
}

export const ONBOARDING_STEPS: QuestionStep[] = [
  {
    id: "companyType",
    title: "What type of event company are you?",
    type: "single",
    columns: 2,
    options: [
      { value: "agency", label: "Event Agency", description: "B2B events for clients" },
      { value: "production", label: "Event Production Company", description: "Technical production, AV, staging" },
      { value: "corporate", label: "Corporate In-House Team", description: "Internal company events" },
      { value: "association", label: "Association/Non-Profit", description: "Conferences, galas, fundraisers" },
      { value: "planner", label: "Independent Event Planner", description: "Weddings, social events" },
      { value: "venue", label: "Venue with Event Services", description: "Hotel, convention center" },
      { value: "other", label: "Other", description: "Other" },
    ],
  },
  {
    id: "eventTypes",
    title: "What types of events do you primarily manage?",
    subtitle: "Select all that apply",
    type: "multi",
    columns: 3,
    options: [
      { value: "corporate", label: "Corporate Events" },
      { value: "trade-shows", label: "Trade Shows & Exhibitions" },
      { value: "weddings", label: "Weddings & Private Celebrations" },
      { value: "concerts", label: "Concerts & Entertainment" },
      { value: "academic", label: "Academic Events" },
      { value: "sports", label: "Sports Events" },
      { value: "galas", label: "Galas & Fundraisers" },
      { value: "product-launches", label: "Product Launches" },
      { value: "cultural", label: "Cultural Events" },
      { value: "hybrid", label: "Hybrid/Virtual Events" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "teamSize",
    title: "How many people work in your events team?",
    type: "single",
    columns: 2,
    options: [
      { value: "1", label: "Just me (solo)" },
      { value: "2-5", label: "2-5 people" },
      { value: "6-15", label: "6-15 people" },
      { value: "16-30", label: "16-30 people" },
      { value: "31-50", label: "31-50 people" },
      { value: "51-100", label: "51-100 people" },
      { value: "100+", label: "100+ people" },
    ],
  },
  {
    id: "eventsPerYear",
    title: "How many events does your company manage per year?",
    type: "single",
    options: [
      { value: "1-5", label: "1-5 events/year", description: "Occasional" },
      { value: "6-20", label: "6-20 events/year", description: "Regular" },
      { value: "21-50", label: "21-50 events/year", description: "Frequent" },
      { value: "51-100", label: "51-100 events/year", description: "High-volume" },
      { value: "100+", label: "100+ events/year", description: "Enterprise-scale" },
    ],
  },
  {
    id: "simultaneousEvents",
    title: "How many events do you typically manage simultaneously?",
    type: "single",
    showIf: (d) => ["21-50", "51-100", "100+"].includes(String(d.eventsPerYear || "")),
    options: [
      { value: "1-3", label: "1-3 events at once" },
      { value: "4-10", label: "4-10 events at once" },
      { value: "11-20", label: "11-20 events at once" },
      { value: "20+", label: "20+ events at once" },
    ],
  },
  {
    id: "eventSize",
    title: "What's the typical size of your events?",
    type: "single",
    options: [
      { value: "intimate", label: "Intimate", description: "10-50 attendees" },
      { value: "medium", label: "Medium", description: "51-200 attendees" },
      { value: "large", label: "Large", description: "201-500 attendees" },
      { value: "very-large", label: "Very Large", description: "501-1,000 attendees" },
      { value: "massive", label: "Massive", description: "1,000+ attendees" },
    ],
  },
  {
    id: "budgetRange",
    title: "What's the typical budget range for your events?",
    subtitle: "This helps us set appropriate budget alerts",
    type: "single",
    options: [
      { value: "5-20k", label: "€5K - €20K", description: "Small budget" },
      { value: "20-50k", label: "€20K - €50K", description: "Medium budget" },
      { value: "50-100k", label: "€50K - €100K", description: "Large budget" },
      { value: "100-250k", label: "€100K - €250K", description: "Very large budget" },
      { value: "250k+", label: "€250K+", description: "Premium events" },
      { value: "prefer-not-say", label: "Prefer not to say" },
    ],
    privacyNote: "Your budget data is private and used only to personalize your experience",
  },
  {
    id: "biggestChallenge",
    title: "What's your BIGGEST challenge when managing events?",
    subtitle: "Select the one that causes you the most stress",
    type: "single",
    options: [
      { value: "surprises", label: "Last-minute surprises & emergencies", description: "Vendors don't show up, deliveries delayed, things go wrong" },
      { value: "budget", label: "Budget overruns", description: "Events consistently go over budget, margin erosion" },
      { value: "communication", label: "Communication chaos", description: "Managing vendors/team across WhatsApp, email, calls" },
      { value: "vendors", label: "Vendor coordination", description: "Tracking which vendors confirmed, deliveries, payments" },
      { value: "multiple-events", label: "Managing multiple events", description: "Juggling 5-10 events simultaneously, losing track" },
      { value: "timeline", label: "Timeline management", description: "Keeping everything on schedule, tasks completed on time" },
      { value: "documents", label: "Document management", description: "Contracts, invoices, BEOs scattered everywhere" },
      { value: "clients", label: "Client communication", description: "Keeping clients updated, managing their expectations" },
    ],
  },
  {
    id: "currentTools",
    title: "How do you currently manage your events?",
    type: "multi",
    columns: 2,
    options: [
      { value: "email", label: "Email (Gmail, Outlook)" },
      { value: "whatsapp", label: "WhatsApp / SMS" },
      { value: "excel", label: "Excel / Google Sheets" },
      { value: "docs", label: "Google Docs / Word" },
      { value: "trello", label: "Trello / Asana / Monday.com" },
      { value: "eventbrite", label: "Eventbrite / Ticketing platforms" },
      { value: "software", label: "Event management software" },
      { value: "custom", label: "Custom tools / In-house software" },
      { value: "notes", label: "Mostly in my head / Notes" },
    ],
  },
  {
    id: "currentSoftware",
    title: "Which event management software do you use?",
    type: "text",
    placeholder: "e.g. Eventbrite, Cvent, Aventri",
    showIf: (d) => (d.currentTools as string[] || []).includes("software"),
  },
  {
    id: "urgency",
    title: "When do you need this solution?",
    type: "single",
    options: [
      { value: "urgent", label: "Urgently", description: "Have events this month, need now" },
      { value: "soon", label: "Soon", description: "Have events in 1-2 months" },
      { value: "planning", label: "Planning ahead", description: "Events in 3-6 months" },
      { value: "exploring", label: "Just exploring", description: "No immediate events planned" },
    ],
  },
  {
    id: "nextEventDate",
    title: "What's your next event date?",
    type: "date",
    showIf: (d) => d.urgency === "urgent",
  },
  {
    id: "primaryGoal",
    title: "What's your main goal with CUT THE CHAOS?",
    type: "single",
    options: [
      { value: "margins", label: "Protect profit margins", description: "Stop budget overruns, track spending in real-time" },
      { value: "time", label: "Save time", description: "Reduce coordination effort, automate updates" },
      { value: "stress", label: "Reduce stress", description: "No more 3am panic calls, catch issues early" },
      { value: "scale", label: "Scale operations", description: "Manage more events without more stress" },
      { value: "collaboration", label: "Better team collaboration", description: "Everyone on same page, clear communication" },
      { value: "professionalize", label: "Professionalize operations", description: "Replace WhatsApp/Excel with proper system" },
      { value: "reporting", label: "Better reporting & insights", description: "Show clients/management professional reports" },
    ],
  },
  {
    id: "teamInvites",
    title: "Want to invite your team now?",
    subtitle: "You can always do this later from settings",
    type: "team",
  },
  {
    id: "confirm",
    title: "Perfect! We're ready to set up your workspace",
    type: "confirm",
  },
];

export function getVisibleSteps(data: Record<string, unknown>): QuestionStep[] {
  return ONBOARDING_STEPS.filter((s) => s.showIf === undefined || s.showIf(data));
}

export function getStepIndex(visibleSteps: QuestionStep[], stepId: QuestionId): number {
  return visibleSteps.findIndex((s) => s.id === stepId);
}
