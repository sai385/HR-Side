"use client";

import { useState } from "react";

export default function AddEmployeePage({
  employeeData = {},
  isViewMode = false,
  isEditMode = false,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    employeeId: employeeData.employeeId || "",
    name: employeeData.name || "",
    email: employeeData.email || "",
    password: employeeData.password || "",
    mobile: employeeData.mobile || "",
    role: employeeData.role || "",
    department: employeeData.department || "",
    address: employeeData.address || "",
    bankAccount: employeeData.bankAccount || "",
    pan: employeeData.pan || "",
    uan: employeeData.uan || "",
    accessCard: employeeData.accessCard || "",
    laptopAssetId: employeeData.laptopAssetId || "",
    additionalAssets: employeeData.additionalAssets || "",

    // document uploads
    panCardFile: null,
    aadharCardFile: null,
    sscCertificateFile: null,
    interCertificateFile: null,
    btechCertificateFile: null,
  });

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0] || null : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          {isEditMode ? "Edit Employee" : "Add Employee"}
        </h1>
        <p className="text-sm text-slate-500">
          {isEditMode
            ? "Update employee details"
            : "Create a new employee record"}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Personal Details</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label="Employee ID"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm text-slate-500">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={isViewMode}
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500 disabled:bg-slate-100"
              rows={3}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Financial Details</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label="Bank Account"
            name="bankAccount"
            value={formData.bankAccount}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="PAN Number"
            name="pan"
            value={formData.pan}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="UAN / PF Number"
            name="uan"
            value={formData.uan}
            onChange={handleChange}
            disabled={isViewMode}
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Asset Details</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label="Access Card"
            name="accessCard"
            value={formData.accessCard}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Laptop Asset ID"
            name="laptopAssetId"
            value={formData.laptopAssetId}
            onChange={handleChange}
            disabled={isViewMode}
          />

          <Field
            label="Additional Assets"
            name="additionalAssets"
            value={formData.additionalAssets}
            onChange={handleChange}
            disabled={isViewMode}
          />
        </div>
      </div>

      {/* SHOW ONLY IN ADD EMPLOYEE */}
      {!isEditMode && !isViewMode && (
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            Document Uploads (Optional)
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FileField
              label="PAN Card"
              name="panCardFile"
              onChange={handleChange}
            />

            <FileField
              label="Aadhar Card"
              name="aadharCardFile"
              onChange={handleChange}
            />

            <FileField
              label="SSC Certificate"
              name="sscCertificateFile"
              onChange={handleChange}
            />

            <FileField
              label="Inter Certificate"
              name="interCertificateFile"
              onChange={handleChange}
            />

            <FileField
              label="B.Tech Certificate"
              name="btechCertificateFile"
              onChange={handleChange}
            />
          </div>
        </div>
      )}

      {!isViewMode && (
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          {isEditMode ? "Update Employee" : "Add Employee"}
        </button>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  disabled = false,
  type = "text",
}) {
  return (
    <div>
      <label className="mb-1 block text-sm text-slate-500">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full rounded-lg border border-slate-300 p-4 outline-none focus:border-blue-500 disabled:bg-slate-100"
      />
    </div>
  );
}

function FileField({ label, name, onChange }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-slate-700">{label}</label>
      <input
        type="file"
        name={name}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-300 p-4 outline-none file:mr-4 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-2 file:text-sm file:font-medium"
      />
    </div>
  );
}