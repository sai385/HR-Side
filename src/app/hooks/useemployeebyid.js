"use client";

import { useEffect, useState } from "react";
import { getEmployeeById } from "../services/employee";

export default function useEmployeeById(empId) {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployee = async () => {
    if (!empId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await getEmployeeById(empId);
      console.log("Single employee response:", response);

      // your backend returns nested sections directly
      if (response?.basic) {
        setEmployee(response);
      } else {
        setEmployee(null);
        setError("Failed to fetch employee");
      }
    } catch (err) {
      console.log("Single employee error:", err);
      console.log("Single employee error data:", err?.response?.data);

      setEmployee(null);
      setError(
        err?.response?.data?.detail ||
          err?.response?.data?.message ||
          err?.message ||
          "Failed to fetch employee"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, [empId]);

  return {
    employee,
    loading,
    error,
    refetch: fetchEmployee,
  };
}