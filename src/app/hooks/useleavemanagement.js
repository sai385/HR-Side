"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getLeaveInsights,
  getLeaves,
  leaveAction,
} from "../services/leaveapprovels";

export default function useLeaveManagement() {
  const [leaves, setLeaves] = useState([]);
  const [filteredLeaves, setFilteredLeaves] = useState([]);

  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(false);
  const [insightLoading, setInsightLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [insightError, setInsightError] = useState("");

  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [insights, setInsights] = useState(null);

  const [selectedLeave, setSelectedLeave] = useState(null);
  const [actionType, setActionType] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");

  const [reasonModalOpen, setReasonModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [insightModalOpen, setInsightModalOpen] = useState(false);

  const fetchLeaves = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getLeaves();
      const leaveList = res?.data || [];

      setLeaves(leaveList);
      setFilteredLeaves(leaveList);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to fetch leaves");
      setLeaves([]);
      setFilteredLeaves([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  useEffect(() => {
    let updatedLeaves = [...leaves];

    if (selectedStatus !== "All") {
      updatedLeaves = updatedLeaves.filter(
        (item) =>
          String(item.status || "").toLowerCase() ===
          selectedStatus.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();

      updatedLeaves = updatedLeaves.filter(
        (item) =>
          String(item.employee_name || "").toLowerCase().includes(query) ||
          String(item.leave_type || "").toLowerCase().includes(query) ||
          String(item.reason || "").toLowerCase().includes(query) ||
          String(item.status || "").toLowerCase().includes(query)
      );
    }

    setFilteredLeaves(updatedLeaves);
  }, [leaves, selectedStatus, searchTerm]);

  const fetchInsights = useCallback(async (employeeId) => {
    try {
      setInsightLoading(true);
      setInsightError("");
      setSelectedEmployeeId(employeeId);

      const res = await getLeaveInsights(employeeId);
      setInsights(res?.data || null);
      setInsightModalOpen(true);
    } catch (err) {
      setInsightError(
        err?.response?.data?.detail || "Failed to fetch leave insights"
      );
      setInsights(null);
      setInsightModalOpen(false);
    } finally {
      setInsightLoading(false);
    }
  }, []);

  const resetActionState = useCallback(() => {
    setSelectedLeave(null);
    setActionType("");
    setRejectionReason("");
    setReasonModalOpen(false);
    setConfirmModalOpen(false);
  }, []);

  const closeAllModals = useCallback(() => {
    setReasonModalOpen(false);
    setConfirmModalOpen(false);
    setInsightModalOpen(false);
    setSelectedLeave(null);
    setActionType("");
    setRejectionReason("");
  }, []);

  const openApproveConfirm = useCallback((leave) => {
    setSelectedLeave(leave);
    setActionType("approve");
    setRejectionReason("");
    setReasonModalOpen(false);
    setConfirmModalOpen(true);
  }, []);

  const openRejectReasonModal = useCallback((leave) => {
    setSelectedLeave(leave);
    setActionType("reject");
    setRejectionReason("");
    setConfirmModalOpen(false);
    setReasonModalOpen(true);
  }, []);

  const continueRejectConfirm = useCallback(() => {
    if (!rejectionReason.trim()) {
      setError("Please enter a rejection reason");
      return;
    }

    setError("");
    setReasonModalOpen(false);
    setConfirmModalOpen(true);
  }, [rejectionReason]);

  const submitLeaveAction = useCallback(async () => {
    if (!selectedLeave?.leave_id) {
      setError("Leave ID is missing");
      return;
    }

    if (!actionType) {
      setError("Invalid action");
      return;
    }

    try {
      setActionLoading(true);
      setError("");

      const payload =
        actionType === "reject"
          ? {
              action: "rejected",
              rejection_reason: rejectionReason.trim(),
            }
          : {
              action: "approved",
              rejection_reason: "",
            };

      await leaveAction(selectedLeave.leave_id, payload);

      await fetchLeaves();

      if (selectedEmployeeId) {
        try {
          const insightRes = await getLeaveInsights(selectedEmployeeId);
          setInsights(insightRes?.data || null);
        } catch {
          // ignore insight refresh failure
        }
      }

      resetActionState();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to update leave status");
    } finally {
      setActionLoading(false);
    }
  }, [
    selectedLeave,
    actionType,
    rejectionReason,
    fetchLeaves,
    resetActionState,
    selectedEmployeeId,
  ]);

  const statusCounts = useMemo(() => {
    return leaves.reduce(
      (acc, item) => {
        const status = String(item.status || "").toLowerCase();

        if (status === "pending") acc.pending += 1;
        if (status === "approved") acc.approved += 1;
        if (status === "rejected") acc.rejected += 1;

        acc.total += 1;
        return acc;
      },
      {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
      }
    );
  }, [leaves]);

  return {
    leaves,
    filteredLeaves,
    insights,
    selectedLeave,
    selectedEmployeeId,
    statusCounts,

    loading,
    insightLoading,
    actionLoading,
    error,
    insightError,
    selectedStatus,
    searchTerm,
    actionType,
    rejectionReason,
    reasonModalOpen,
    confirmModalOpen,
    insightModalOpen,

    setSelectedStatus,
    setSearchTerm,
    setRejectionReason,
    setInsightModalOpen,

    fetchLeaves,
    fetchInsights,
    openApproveConfirm,
    openRejectReasonModal,
    continueRejectConfirm,
    closeAllModals,
    resetActionState,
    submitLeaveAction,
  };
}