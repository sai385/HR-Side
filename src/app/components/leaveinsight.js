"use client";

import StatCard from "./statcard";
import { Users, Clock3, CalendarDays } from "lucide-react";

export default function LeaveInsights({ leaveInsights }) {
  if (!leaveInsights) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">

      <h3 className="text-lg font-semibold text-slate-900">
        Leave Insights
      </h3>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Leaves"
          value={leaveInsights.totalLeaves}
          icon={Users}
          iconBg="bg-blue-100"
        />

        <StatCard
          title="Remaining"
          value={leaveInsights.remaining}
          icon={Clock3}
          iconBg="bg-green-100"
        />

        <StatCard
          title="This Quarter"
          value={leaveInsights.thisQuarter}
          icon={CalendarDays}
          iconBg="bg-purple-100"
        />

      </div>

      {/* MONTHLY BREAKDOWN */}
      <div>
        <h4 className="text-sm font-semibold text-slate-700 mb-2">
          Monthly Breakdown
        </h4>

        <div className="space-y-2">
          {leaveInsights.monthlyBreakdown.map((month) => (
            <div
              key={month.label}
              className="flex justify-between border-b py-2 text-sm"
            >
              <span>{month.label}</span>
              <span>{month.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* LEAVE TYPES */}
      <div>
        <h4 className="text-sm font-semibold text-slate-700 mb-2">
          Leave Types
        </h4>

        <div className="space-y-2">
          {leaveInsights.leaveTypes.map((type) => (
            <div
              key={type.label}
              className="flex justify-between border-b py-2 text-sm"
            >
              <span>{type.label}</span>
              <span>{type.value}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}