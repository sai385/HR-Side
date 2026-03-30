"use client";

import { useState } from "react";
import { updateEmployee } from "../services/employee";

export default function useUpdateEmployee(onSuccess) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpdateEmployee = async (empId, values) => {
    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      if (values.name !== undefined) formData.append("name", values.name || "");
      if (values.phone_number !== undefined)
        formData.append("phone_number", values.phone_number || "");
      if (values.address !== undefined)
        formData.append("address", values.address || "");
      if (values.company_email !== undefined)
        formData.append("company_email", values.company_email || "");
      if (values.personal_email !== undefined)
        formData.append("personal_email", values.personal_email || "");
      if (values.designation_id !== undefined)
        formData.append("designation_id", values.designation_id || "");
      if (values.department_id !== undefined)
        formData.append("department_id", values.department_id || "");
      if (values.password !== undefined)
        formData.append("password", values.password || "");
      if (values.bank_account !== undefined)
        formData.append("bank_account", values.bank_account || "");
      if (values.pan_number !== undefined)
        formData.append("pan_number", values.pan_number || "");
      if (values.uan_number !== undefined)
        formData.append("uan_number", values.uan_number || "");
      if (values.access_card !== undefined)
        formData.append("access_card", values.access_card || "");
      if (values.laptop_id !== undefined)
        formData.append("laptop_id", values.laptop_id || "");
      if (values.assets !== undefined)
        formData.append("assets", values.assets || "");

      if (values.photo) {
        formData.append("photo", values.photo);
      }

      const response = await updateEmployee(empId, formData);

      if (!response?.success) {
        setError(response?.message || "Failed to update employee");
      } else if (onSuccess) {
        onSuccess(response);
      }

      return response;
    } catch (err) {
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update employee";

      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    handleUpdateEmployee,
  };
}