import type { Event, OnboardingData } from "./types";

function id(): string {
  return Math.random().toString(36).slice(2, 11);
}

/** Map budget range to typical event budget (total in EUR) */
function budgetFromRange(range: string): { total: number; spentPct: number }[] {
  switch (range) {
    case "5-20k":
      return [
        { total: 15000, spentPct: 0.9 },
        { total: 12000, spentPct: 0.95 },
        { total: 18000, spentPct: 0.85 },
      ];
    case "20-50k":
      return [
        { total: 45000, spentPct: 0.9 },
        { total: 38000, spentPct: 0.95 },
        { total: 42000, spentPct: 0.88 },
      ];
    case "50-100k":
      return [
        { total: 50000, spentPct: 0.9 },
        { total: 40000, spentPct: 0.95 },
        { total: 75000, spentPct: 0.99 },
      ];
    case "100-250k":
      return [
        { total: 120000, spentPct: 0.9 },
        { total: 180000, spentPct: 0.92 },
        { total: 210000, spentPct: 0.95 },
      ];
    case "250k+":
      return [
        { total: 300000, spentPct: 0.88 },
        { total: 400000, spentPct: 0.9 },
        { total: 500000, spentPct: 0.92 },
      ];
    default:
      return [
        { total: 50000, spentPct: 0.9 },
        { total: 40000, spentPct: 0.95 },
        { total: 75000, spentPct: 0.99 },
      ];
  }
}

/** Build 3 sample events from onboarding answers */
export function generateSampleEvents(data: OnboardingData): Event[] {
  const eventTypes = Array.isArray(data?.eventTypes) ? data.eventTypes : [];
  const budgetConfigs = budgetFromRange(typeof data?.budgetRange === "string" ? data.budgetRange : "50-100k");

  const templates: { title: string; location: string; time: string; date: string }[] = [];

  if (eventTypes.includes("Corporate Events") || eventTypes.length === 0) {
    templates.push({
      title: "Tech Summit 2026",
      location: "in defense",
      time: "16:00",
      date: "04/18/26",
    });
  }
  if (eventTypes.includes("Product Launches") || templates.length < 3) {
    templates.push({
      title: "Product Launch",
      location: "downtown",
      time: "14:30",
      date: "04/20/26",
    });
  }
  if (eventTypes.includes("Academic Events") || eventTypes.includes("Galas & Fundraisers") || templates.length < 3) {
    templates.push({
      title: "Annual Conference",
      location: "convention center",
      time: "09:00",
      date: "04/22/26",
    });
  }
  if (eventTypes.includes("Weddings & Private Celebrations")) {
    templates[Math.min(1, templates.length - 1)] = {
      title: "Wedding: Sophie & Tom",
      location: "Garden Estate",
      time: "15:00",
      date: "05/15/26",
    };
  }

  while (templates.length < 3) {
    templates.push({
      title: `Event ${templates.length + 1}`,
      location: "TBD",
      time: "12:00",
      date: "06/01/26",
    });
  }

  return templates.slice(0, 3).map((t, i) => {
    const cfg = budgetConfigs[i] || budgetConfigs[0];
    const total = cfg.total;
    const spent = Math.round(total * cfg.spentPct);
    const pct = Math.round((spent / total) * 100);
    let status: Event["status"] = "on-track";
    let alerts = 0;
    if (pct >= 98) {
      status = "critical";
      alerts = 2;
    } else if (pct >= 90 || (i === 1 && pct >= 85)) {
      status = "at-risk";
      alerts = i === 1 ? 2 : 1;
    }
    const vendorsTotal = 10;
    const vendorsConfirmed = status === "on-track" ? 10 : status === "at-risk" ? 8 : 10;

    return {
      id: id(),
      title: t.title,
      location: t.location,
      time: t.time,
      date: t.date,
      emoji: "",
      status,
      vendors: { confirmed: vendorsConfirmed, total: vendorsTotal },
      budget: { spent, total },
      alerts,
      isPast: false,
    };
  });
}
