"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useAttendanceOverview from "@/app/hooks/useattendance";

export default function AttendancePage() {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1));

  const monthIndex = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const month = monthIndex + 1;

  const { data: attendanceData, loading, error } = useAttendanceOverview(
    year,
    month
  );

  const previousMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  const calendarCells = useMemo(() => {
    if (!attendanceData.length) return [];

    const firstDate = new Date(attendanceData[0].date);
    const firstDayIndex = firstDate.getDay();

    const cells = [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push({
        empty: true,
        key: `empty-start-${i}`,
      });
    }

    attendanceData.forEach((item) => {
      cells.push({
        key: item.date,
        empty: false,
        day: item.day,
        type: item.type,
        weekday: item.weekday,
        date: item.date,
      });
    });

    while (cells.length % 7 !== 0) {
      cells.push({
        empty: true,
        key: `empty-end-${cells.length}`,
      });
    }

    return cells;
  }, [attendanceData]);

  const getDayStyle = (type) => {
    switch (type) {
      case "working_day":
        return "border border-emerald-200 bg-emerald-50 text-emerald-900";
      case "weekend":
        return "bg-slate-100 text-slate-500";
      case "public_holiday":
        return "bg-orange-600 text-white";
      case "festival_holiday":
        return "bg-violet-700 text-white";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const LegendItem = ({ color, label }) => (
    <div className="flex items-center gap-2">
      <span className={`h-4 w-4 rounded-md ${color}`} />
      <span className="text-sm text-slate-600">{label}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Attendance Overview
        </h1>

        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={previousMonth}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <ChevronLeft size={18} />
          </button>

          <p className="min-w-[150px] text-lg font-medium text-slate-600">
            {months[monthIndex]} {year}
          </p>

          <button
            type="button"
            onClick={nextMonth}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <LegendItem
          color="border border-emerald-200 bg-emerald-50"
          label="Working Day"
        />
        <LegendItem color="bg-slate-100" label="Weekend" />
        <LegendItem color="bg-orange-600" label="Public Holiday" />
        <LegendItem color="bg-violet-700" label="Festival Holiday" />
      </div>

      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
          Loading attendance overview...
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 shadow-sm">
          {error}
        </div>
      )}

      <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="pb-1 text-center text-sm font-semibold text-slate-500"
            >
              {day}
            </div>
          ))}

          {calendarCells.map((item) =>
            item.empty ? (
              <div key={item.key} className="h-12 rounded-xl" />
            ) : (
              <div
                key={item.key}
                title={`${item.weekday} - ${item.date}`}
                className={`flex h-12 items-center justify-center rounded-xl text-sm font-medium ${getDayStyle(
                  item.type
                )}`}
              >
                {item.day}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}