"use client";

import { useState } from "react";
import { deleteEmployee } from "../services/employee";

export default function useDeleteEmployee(onSuccess) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDeleteEmployee = async (empId) => {
    try {
      setLoading(true);
      setError("");

      const response = await deleteEmployee(empId);

      if (!response?.success) {
        setError(response?.message || "Failed to delete employee");
      } else if (onSuccess) {
        onSuccess(response);
      }

      return response;
    } catch (err) {
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete employee";

      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    handleDeleteEmployee,
  };
}