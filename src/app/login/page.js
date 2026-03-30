"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import useLogin from "../hooks/uselogin";

export default function LoginPage() {
  const {
    formData,
    loading,
    error,
    handleChange,
    handleLogin,
  } = useLogin();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        {/* Logo */}
        <div className="flex flex-col items-center text-center">
          <Image
            src="/ameya.png"
            alt="Ameya Logo"
            width={100}
            height={100}
            priority
          />

          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Ameya Company
          </h1>

          <p className="text-sm text-slate-500">
            HR Portal Login
          </p>
        </div>

        {/* HR Login Form */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="text-blue-600" size={20} />
            <h2 className="text-lg font-semibold text-slate-900">HR Login</h2>
          </div>

          {/* 🔥 FORM CONNECTED */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm text-slate-600">
                HR Email
              </label>
              <input
                type="email"
                name="company_email"
                value={formData.company_email}
                onChange={handleChange}
                placeholder="Enter HR email"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm text-slate-600">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* ❌ Error Message */}
            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}