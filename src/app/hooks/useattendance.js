"use client";

import { useEffect, useState } from "react";
import { getAttendanceOverview } from "../services/attendence";

export default function useAttendanceOverview(year, month) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getAttendanceOverview(year, month);
      setData(res.data || []);
    } catch (err) {
      console.error("Attendance fetch error:", err);
      setError(err.response?.data?.detail || "Something went wrong");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (year && month) {
      fetchData();
    }
  }, [year, month]);

  return { data, loading, error, refetch: fetchData };
}