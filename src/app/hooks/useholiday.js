"use client";

import { useEffect, useState } from "react";
import { getHolidays,deleteHoliday,createHoliday } from "../services/holiday";

export default function useHolidays() {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchHolidays = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getHolidays();
      setHolidays(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error("Get holidays error:", err);
      setError(err.response?.data?.detail || "Failed to fetch holidays");
      setHolidays([]);
    } finally {
      setLoading(false);
    }
  };

  const addHoliday = async (payload) => {
    try {
      setSubmitting(true);
      setError(null);

      const newHoliday = await createHoliday(payload);

      setHolidays((prev) => [...prev, newHoliday]);
      return { success: true, data: newHoliday };
    } catch (err) {
      console.error("Create holiday error:", err);
      const message =
        err.response?.data?.detail || "Failed to create holiday";
      setError(message);
      return { success: false, error: message };
    } finally {
      setSubmitting(false);
    }
  };

  const removeHoliday = async (holidayId) => {
    try {
      setSubmitting(true);
      setError(null);

      await deleteHoliday(holidayId);

      setHolidays((prev) => prev.filter((item) => item.id !== holidayId));
      return { success: true };
    } catch (err) {
      console.error("Delete holiday error:", err);
      const message =
        err.response?.data?.detail || "Failed to delete holiday";
      setError(message);
      return { success: false, error: message };
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  return {
    holidays,
    loading,
    submitting,
    error,
    refetch: fetchHolidays,
    addHoliday,
    removeHoliday,
  };
}