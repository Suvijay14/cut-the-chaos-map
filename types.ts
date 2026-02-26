/** Org role for B2B multi-tenant */
export type OrgRole = "owner" | "admin" | "manager" | "coordinator" | "viewer";

export interface Organisation {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  plan: "free" | "pro" | "enterprise";
  owner_id: string;
  max_members: number;
  created_at: string;
  updated_at: string;
}

export interface OrgMember {
  id: string;
  org_id: string;
  user_id: string | null;
  role: OrgRole;
  invite_email: string;
  invite_status: "pending" | "accepted" | "declined";
  invited_by: string | null;
  joined_at: string | null;
  created_at: string;
  organisations?: Organisation;
}

export interface OrgInvite {
  id: string;
  org_id: string;
  invited_by: string;
  invite_email: string;
  role: OrgRole;
  token: string;
  expires_at: string;
  accepted_at: string | null;
  declined_at: string | null;
  created_at: string;
  organisations?: Organisation;
}

export interface EventAssignment {
  id: string;
  org_id: string;
  event_id: string;
  user_id: string;
  assigned_by: string | null;
  created_at: string;
}

/** Onboarding questionnaire choices (stored in Supabase user_preferences + localStorage) */
export interface TeamInvite {
  name: string;
  email: string;
  role: string;
}

export interface OnboardingData {
  companyType: string;
  eventTypes: string[];
  teamSize: string;
  eventsPerYear: string;
  simultaneousEvents?: string;
  eventSize: string;
  budgetRange: string;
  biggestChallenge: string;
  currentTools: string[];
  currentSoftware?: string;
  urgency: string;
  nextEventDate?: string;
  primaryGoal: string;
  teamInvites?: TeamInvite[];
}

/** Event status for ongoing events */
export type EventStatus = "on-track" | "at-risk" | "critical";

/** Main event interface */
export interface Event {
  id: string;
  title: string;
  location: string;
  time: string;
  date: string;
  emoji: string;
  status: EventStatus;
  vendors: { confirmed: number; total: number };
  budget: { spent: number; total: number };
  alerts: number;
  isPast: boolean;
}

/** Notification type for icon mapping */
export type NotificationType =
  | "assignment"
  | "alert"
  | "completion"
  | "message";

/** Notification interface */
export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  eventId?: string;
}

/** Team member (from DB + optional for forms) */
export interface TeamMember {
  id: string;
  owner_id: string;
  org_id?: string | null;
  name: string;
  role: string | null;
  email: string | null;
  phone: string | null;
  notes: string | null;
  status: "active" | "invited" | "inactive";
  avatar_initials: string | null;
  imported_from_doc_id: string | null;
  created_at: string;
  updated_at: string;
}

/** Document (uploaded file metadata in DB) */
export interface Document {
  id: string;
  owner_id: string;
  org_id?: string | null;
  created_by?: string | null;
  file_name: string;
  file_type: string;
  file_size_bytes: number | null;
  storage_path: string | null;
  storage_url: string | null;
  document_type: "team_roster" | "contract" | "schedule" | "budget" | "other";
  member_count: number;
  import_status: "processing" | "completed" | "failed";
  source_url: string | null;
  created_at: string;
}

/** Tag: one per team member, for @mentions */
export interface Tag {
  id: string;
  owner_id: string;
  org_id?: string | null;
  team_member_id: string;
  tag_handle: string;
  display_name: string;
  role: string | null;
  avatar_initials: string | null;
  color: string;
  created_at: string;
}

/** Task (Supabase) */
export interface Task {
  id: string;
  owner_id: string;
  org_id?: string | null;
  created_by?: string | null;
  event_id: string | null;
  title: string;
  description: string | null;
  assigned_tag_id: string | null;
  assigned_member_id: string | null;
  due_date: string | null;
  priority: "low" | "medium" | "high" | "critical";
  status: "pending" | "in_progress" | "completed" | "blocked";
  created_at: string;
  updated_at: string;
}
