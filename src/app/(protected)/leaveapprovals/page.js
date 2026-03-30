"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  X,
  ChevronDown,
  ChevronRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  User,
  Loader2,
} from "lucide-react";
import Table from "@/app/components/table/table";
import StatCard from "@/app/components/statcard";
import ReasonModal from "@/app/components/reasonmodel";
import ConfirmModel from "@/app/components/conformmodel";
import EmptyState from "@/app/components/table/emptytable";
import useLeaveManagement from "@/app/hooks/useleavemanagement";

export default function LeaveApprovalsPage() {
  const columns = [
    "Employee",
    "Type",
    "Date Range",
    "Reason",
    "Status",
    "Actions",
  ];

  const historyColumns = ["Date Range", "Type", "Reason", "Status"];

  const {
    filteredLeaves,
    insights,
    loading,
    insightLoading,
    actionLoading,
    error,
    rejectionReason,
    actionType,
    reasonModalOpen,
    confirmModalOpen,
    setRejectionReason,
    fetchInsights,
    openApproveConfirm,
    openRejectReasonModal,
    continueRejectConfirm,
    closeAllModals,
    submitLeaveAction,
  } = useLeaveManagement();

  const [expandedEmployee, setExpandedEmployee] = useState(null);

  const employeeHistory = useMemo(() => {
    return filteredLeaves.reduce((acc, leave) => {
      const employeeName = leave.employee_name || "Unknown";

      if (!acc[employeeName]) {
        acc[employeeName] = {
          employeeId: leave.employee_id,
          leaves: [],
        };
      }

      acc[employeeName].leaves.push(leave);
      return acc;
    }, {});
  }, [filteredLeaves]);

  const employeeNames = Object.keys(employeeHistory);

  const getLatestLeave = (employeeName) => {
    const employeeLeaves = employeeHistory[employeeName]?.leaves || [];

    if (!employeeLeaves.length) return null;

    const pendingLeaves = employeeLeaves.filter(
      (leave) => String(leave.status || "").toLowerCase() === "pending"
    );

    if (pendingLeaves.length > 0) {
      return pendingLeaves[pendingLeaves.length - 1];
    }

    return employeeLeaves[employeeLeaves.length - 1];
  };

  const toggleEmployee = async (employeeName) => {
    if (expandedEmployee === employeeName) {
      setExpandedEmployee(null);
      return;
    }

    setExpandedEmployee(employeeName);

    const employeeId = employeeHistory[employeeName]?.employeeId;
    if (employeeId) {
      await fetchInsights(employeeId);
    }
  };

  const getStatusBadge = (status) => {
    const normalizedStatus = String(status || "").toLowerCase();

    if (normalizedStatus === "pending") {
      return (
        <span className="inline-flex rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
          Pending
        </span>
      );
    }

    if (normalizedStatus === "approved") {
      return (
        <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
          Approved
        </span>
      );
    }

    if (normalizedStatus === "rejected") {
      return (
        <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
          Rejected
        </span>
      );
    }

    return (
      <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
        {status || "--"}
      </span>
    );
  };

  const getConfirmTitle = () => {
    if (actionType === "approve") return "Confirm Approval";
    if (actionType === "reject") return "Confirm Rejection";
    return "Confirm Action";
  };

  const getConfirmMessage = () => {
    if (actionType === "approve") {
      return "Are you sure you want to approve this leave request?";
    }

    if (actionType === "reject") {
      return "Are you sure you want to reject this leave request?";
    }

    return "Are you sure you want to continue?";
  };

  const getConfirmButtonClass = () => {
    if (actionType === "approve") {
      return "bg-green-600 text-white hover:bg-green-700";
    }

    return "bg-red-600 text-white hover:bg-red-700";
  };

  return (
    <>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Leave Approvals</h1>
          <p className="mt-1 text-sm text-slate-500">
            Review and manage employee leave requests
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading leave requests...
            </div>
          </div>
        ) : (
          <Table columns={columns}>
            {employeeNames.length > 0 ? (
              employeeNames.map((employeeName) => {
                const latestLeave = getLatestLeave(employeeName);
                const isExpanded = expandedEmployee === employeeName;

                return (
                  <React.Fragment key={employeeName}>
                    <tr className="border-b border-slate-100 align-top">
                      <td className="px-6 py-3">
                        <button
                          type="button"
                          onClick={() => toggleEmployee(employeeName)}
                          className="flex items-center gap-2 text-left font-semibold text-slate-900 transition hover:text-blue-600"
                        >
                          {isExpanded ? (
                            <ChevronDown size={18} />
                          ) : (
                            <ChevronRight size={18} />
                          )}
                          <span>{employeeName}</span>
                        </button>
                      </td>

                      <td className="px-6 py-3 text-sm text-slate-700">
                        {latestLeave?.leave_type || "—"}
                      </td>

                      <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700">
                        {latestLeave?.date_range || "—"}
                      </td>

                      <td className="px-6 py-3 text-sm text-slate-500">
                        <p className="max-w-[220px] truncate">
                          {latestLeave?.reason || "—"}
                        </p>
                      </td>

                      <td className="px-6 py-3">
                        {latestLeave?.status
                          ? getStatusBadge(latestLeave.status)
                          : "—"}
                      </td>

                      <td className="px-6 py-3">
                        {String(latestLeave?.status || "").toLowerCase() ===
                        "pending" ? (
                          <div className="flex w-full max-w-[300px] gap-3">
                            <button
                              type="button"
                              onClick={() => openApproveConfirm(latestLeave)}
                              disabled={actionLoading}
                              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              <Check size={16} />
                              Approve
                            </button>

                            <button
                              type="button"
                              onClick={() => openRejectReasonModal(latestLeave)}
                              disabled={actionLoading}
                              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              <X size={16} />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-500">
                            {String(latestLeave?.status || "").toLowerCase() ===
                            "rejected"
                              ? latestLeave?.rejection_reason || "Rejected"
                              : "Already processed"}
                          </span>
                        )}
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="bg-slate-50/40">
                        <td colSpan={6} className="px-4 py-4">
                          <div className="space-y-4">
                            <div>
                              <h2 className="text-lg font-bold text-slate-900">
                                Leave Insights — {employeeName}
                              </h2>
                            </div>

                            {insightLoading ? (
                              <div className="flex min-h-[120px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <Loader2 className="h-5 w-5 animate-spin" />
                                  Loading insights...
                                </div>
                              </div>
                            ) : insights ? (
                              <>
                                <div className="flex w-full gap-4">
                                  <div className="min-w-0 flex-1">
                                    <StatCard
                                      title="Remaining Leaves"
                                      value={insights.remaining_leaves ?? 0}
                                      icon={User}
                                      iconBg="bg-blue-100"
                                    />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <StatCard
                                      title="Used Leaves"
                                      value={insights.used_leaves ?? 0}
                                      icon={Clock3}
                                      iconBg="bg-yellow-100"
                                    />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <StatCard
                                      title="Mar"
                                      value={insights.monthly?.mar ?? 0}
                                      icon={CalendarDays}
                                      iconBg="bg-indigo-100"
                                    />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <StatCard
                                      title="Feb"
                                      value={insights.monthly?.feb ?? 0}
                                      icon={CheckCircle2}
                                      iconBg="bg-green-100"
                                    />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <StatCard
                                      title="Jan"
                                      value={insights.monthly?.jan ?? 0}
                                      icon={XCircle}
                                      iconBg="bg-red-100"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <h3 className="text-lg font-bold text-slate-900">
                                    Leave History
                                  </h3>

                                  <Table columns={historyColumns}>
                                    {(insights.leave_history || []).length > 0 ? (
                                      insights.leave_history.map((leave, index) => (
                                        <tr
                                          key={index}
                                          className="border-b border-slate-100"
                                        >
                                          <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700">
                                            {leave.date_range}
                                          </td>

                                          <td className="px-6 py-3 text-sm font-medium text-slate-800">
                                            {leave.type}
                                          </td>

                                          <td className="px-6 py-3 text-sm text-slate-500">
                                            {leave.reason}
                                          </td>

                                          <td className="px-6 py-3">
                                            {getStatusBadge(leave.status)}
                                          </td>
                                        </tr>
                                      ))
                                    ) : (
                                      <EmptyState
                                        colSpan={historyColumns.length}
                                        message="No leave history found"
                                      />
                                    )}
                                  </Table>
                                </div>
                              </>
                            ) : (
                              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
                                No insights available
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              <EmptyState
                colSpan={columns.length}
                message="No leave requests found"
              />
            )}
          </Table>
        )}
      </div>

      <ReasonModal
        open={reasonModalOpen}
        title="Rejection Reason"
        label="Reason for rejection"
        placeholder="Provide a reason for rejecting this leave request"
        buttonText="Next"
        buttonClassName="bg-blue-600 hover:bg-blue-700"
        value={rejectionReason}
        onChange={setRejectionReason}
        onClose={closeAllModals}
        onSubmit={continueRejectConfirm}
      />

      <ConfirmModel
        open={confirmModalOpen}
        title={getConfirmTitle()}
        message={getConfirmMessage()}
        cancelText="Cancel"
        confirmText={
          actionLoading
            ? "Please wait..."
            : actionType === "approve"
            ? "Approve"
            : "Reject"
        }
        confirmClassName={getConfirmButtonClass()}
        onClose={closeAllModals}
        onConfirm={submitLeaveAction}
      />
    </>
  );
}