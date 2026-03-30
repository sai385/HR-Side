"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../services/login";

export default function useLogin() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    company_email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await loginUser(formData);

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("user_id", String(data.user_id));
      localStorage.setItem("company_email", data.company_email);

      setSuccess("Login successful");

      if (data.role === "HR") {
        router.push("/dashboard");
      } else if (data.role === "EMPLOYEE") {
        router.push("/employee-dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          err?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    loading,
    error,
    success,
    handleChange,
    handleLogin,
  };
}