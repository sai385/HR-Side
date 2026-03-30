"use client";

import { X } from "lucide-react";

export default function ReasonModal({
  open,
  title,
  label,
  placeholder,
  buttonText = "Next",
  buttonClassName = "bg-blue-600 hover:bg-red-700",
  value = "",
  onChange,
  onClose,
  onSubmit,
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>

          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
          {children ? (
            children
          ) : (
            <div>
              <label className="text-sm font-medium text-slate-900">
                {label} <span className="text-red-500">*</span>
              </label>

              <textarea
                rows={3}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                className="mt-2 w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <button
            type="button"
            onClick={onSubmit}
            className={`w-full rounded-md py-3 text-sm font-medium text-white transition ${buttonClassName}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}