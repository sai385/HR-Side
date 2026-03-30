"use client";

import { useState } from "react";
import { createEmployee } from "../services/employee";

export default function useCreateEmployee(onSuccess) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateEmployee = async (values) => {
    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("employee_code", values.employee_code || "");
      formData.append("name", values.name || "");
      formData.append("phone_number", values.phone_number || "");
      formData.append("address", values.address || "");
      formData.append("company_email", values.company_email || "");
      formData.append("personal_email", values.personal_email || "");
      formData.append("designation_id", values.designation_id || "");
      formData.append("department_id", values.department_id || "");
      formData.append("password", values.password || "");
      formData.append("role", values.role || "");
      formData.append("bank_account", values.bank_account || "");
      formData.append("pan_number", values.pan_number || "");
      formData.append("uan_number", values.uan_number || "");
      formData.append("access_card", values.access_card || "");
      formData.append("laptop_id", values.laptop_id || "");
      formData.append("assets", values.assets || "");

      if (values.photo) {
        formData.append("photo", values.photo);
      }

      const response = await createEmployee(formData);

      if (response?.success) {
        if (onSuccess) {
          onSuccess(response);
        }
      } else {
        setError(response?.message || "Failed to create employee");
      }

      return response;
    } catch (err) {
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to create employee";

      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    handleCreateEmployee,
  };
}