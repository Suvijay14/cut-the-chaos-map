# CUT THE CHAOS – Event Dashboard MVP

Next.js 14 (App Router) dashboard for event management, built to the MVP spec.

## Stack

- **Next.js 14** (App Router)
- **React** + **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Go to Dashboard** to open the main dashboard.

## Features

- **Collapsible sidebar** (240px ↔ 60px), state in `localStorage`, overlay on mobile
- **Top nav**: logo, desktop search, notification bell with badge, user menu, logout
- **Notification panel**: dropdown with sample notifications, “Mark all as read”
- **Dashboard**: greeting, 4 quick stat cards, ongoing events (with filters/sort), past events, “Add Event” card
- **Event cards**: status badge, location/time/date, vendors, budget, progress bar, alerts, View Event / Message Team
- **Add Event modal** (opens from “Add Event” card)
- **Responsive**: mobile &lt;768px, tablet 768–1024px, desktop &gt;1024px
- **Accessibility**: skip link, ARIA, keyboard support, focus styles

## Project structure

```
app/
  dashboard/
    page.tsx           # Dashboard page
    DashboardClient.tsx
  layout.tsx
  page.tsx             # Home with link to dashboard
components/
  layout/
    Sidebar.tsx
    TopNav.tsx
    NotificationPanel.tsx
  dashboard/
    StatsCards.tsx
    EventCard.tsx
    PastEventCard.tsx
    EventsGrid.tsx
    AddEventCard.tsx
    AddEventModal.tsx
  ui/
    Button.tsx
    Badge.tsx
lib/
  types.ts
  sampleData.ts
  SidebarContext.tsx
```

## Sample data

- 3 ongoing events (Tech Summit 2026, Product Launch, Annual Conference)
- 6 past events (Winter Gala 2025, Summer Festival, etc.)
- 4 notifications (assignment, budget alert, task completed, new message)
