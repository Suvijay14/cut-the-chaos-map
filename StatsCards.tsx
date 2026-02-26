"use client";

import { Calendar, AlertTriangle, DollarSign, Users } from "lucide-react";

function formatBudget(amount: number): string {
  if (amount >= 1000) return `€${(amount / 1000).toFixed(0)}K`;
  return `€${amount}`;
}

interface StatsCardsProps {
  eventCount?: number;
  alertCount?: number;
  totalBudget?: number;
  vendorCount?: number;
}

export function StatsCards({
  eventCount = 0,
  alertCount = 0,
  totalBudget = 0,
  vendorCount = 0,
}: StatsCardsProps) {
  const stats = [
    {
      label: "Active",
      value: `${eventCount} Events`,
      icon: Calendar,
      color: "text-teal",
      bgColor: "bg-teal/10",
    },
    {
      label: "Critical",
      value: `${alertCount} Alerts`,
      icon: AlertTriangle,
      color: "text-critical",
      bgColor: "bg-critical/10",
    },
    {
      label: "Total Budget",
      value: formatBudget(totalBudget),
      icon: DollarSign,
      color: "text-text-primary",
      bgColor: "bg-border-light",
    },
    {
      label: "In Network",
      value: `${vendorCount} Vendors`,
      icon: Users,
      color: "text-text-primary",
      bgColor: "bg-border-light",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="rounded-xl border border-border-light bg-white p-6 transition-shadow duration-200 hover:shadow-md"
          >
            <div
              className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor} ${stat.color} mb-3`}
            >
              <Icon className="h-6 w-6" aria-hidden />
            </div>
            <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            <p className="text-sm text-text-secondary">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
