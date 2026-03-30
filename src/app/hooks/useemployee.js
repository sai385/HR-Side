"use client";

import { useEffect, useState } from "react";
import { getEmployees } from "../services/employee";

export default function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEmployees();

      console.log("Employees API response:", response);

      // 🔥 IMPORTANT (based on your backend style)
      if (response?.success) {
        setEmployees(response.data || []);
      } else {
        setEmployees([]);
        setError(response?.message || "Failed to fetch employees");
      }

    } catch (err) {
      console.log("Employees error:", err);

      setError(
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch employees"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return {
    employees,
    loading,
    error,
    refetch: fetchEmployees,
  };
}