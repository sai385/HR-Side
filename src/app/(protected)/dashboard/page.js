"use client";

import { Users, Clock3, CalendarDays, Sparkles } from "lucide-react";
import StatCard from "@/app/components/statcard";
import Table from "@/app/components/table/table";
import useDashboard from "@/app/hooks/usedashboard";
import EmptyState from "@/app/components/table/emptytable";

export default function DashboardPage() {
  const { dashboard, loading, error } = useDashboard();

  const columns = ["Employee", "Type", "Date Range", "Reason", "Status"];

  const totalEmployees = dashboard?.total_employees ?? "--";
  const leavesPending = dashboard?.leaves_pending ?? "--";
  const onLeaveToday = dashboard?.on_leave_today ?? "--";
  const upcomingHolidays = dashboard?.upcoming_holidays ?? "--";
  const pendingRows = dashboard?.pending_leaverequest ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="mt-3 text-sm text-slate-500">
          Overview of your organization
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={loading ? "..." : totalEmployees}
          icon={Users}
          iconBg="bg-blue-100"
        />

        <StatCard
          title="Leaves Pending"
          value={loading ? "..." : leavesPending}
          icon={Clock3}
          iconBg="bg-yellow-100"
        />

        <StatCard
          title="On Leave Today"
          value={loading ? "..." : onLeaveToday}
          icon={CalendarDays}
          iconBg="bg-red-100"
        />

        <StatCard
          title="Upcoming Holidays"
          value={loading ? "..." : upcomingHolidays}
          icon={Sparkles}
          iconBg="bg-purple-100"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Pending Leave Requests
        </h2>

        <Table columns={columns}>
          {loading ? (
            <EmptyState
              colSpan={columns.length}
              message="Loading pending leave requests..."
            />
          ) : pendingRows.length > 0 ? (
            pendingRows.map((row, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 last:border-b-0"
              >
                <td className="px-8 py-5 font-semibold text-slate-900">
                  {row.employee_name}
                </td>

                <td className="px-8 py-5 text-slate-700">
                  {row.leave_type}
                </td>

                <td className="whitespace-nowrap px-8 py-5 text-slate-700">
                  {row.start_date} — {row.end_date}
                </td>

                <td className="px-8 py-5 text-slate-600">{row.reason}</td>

                <td className="px-8 py-5">
                  <span className="inline-flex rounded-full bg-yellow-100 px-4 py-1 text-sm font-semibold text-yellow-700">
                    {row.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <EmptyState
              colSpan={columns.length}
              message="No pending leave requests"
            />
          )}
        </Table>
      </div>
    </div>
  );
}