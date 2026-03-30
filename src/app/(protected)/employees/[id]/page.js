

"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import LeaveInsights from "@/app/components/leaveinsight";
import {
  Pencil,
  Trash2,
  FileText,
  Download,
  Eye,
  X,
} from "lucide-react";
import AddEmployeePage from "@/app/components/employeeform";
import useEmployeeById from "@/app/hooks/useemployeebyid";
import useDeleteEmployee from "@/app/hooks/usedeleteemployee";
import useUpdateEmployee from "@/app/hooks/useupdateemployee";

export default function EmployeeProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const [openEditForm, setOpenEditForm] = useState(false);

  const { employee, loading, error, refetch } = useEmployeeById(id);

  const { loading: updateLoading, error: updateError, handleUpdateEmployee } =
    useUpdateEmployee(async () => {
      setOpenEditForm(false);
      await refetch();
    });

  const { loading: deleteLoading, error: deleteError, handleDeleteEmployee } =
    useDeleteEmployee(() => {
      router.push("/employees");
    });

  const mappedEmployee = useMemo(() => {
    if (!employee) return {};

    return {
      employeeId: employee.basic?.employee_code || "",
      employee_code: employee.basic?.employee_code || "",
      id: employee.basic?.id || "",
      name: employee.basic?.name || "",
      email: employee.basic?.email || "",
      company_email: employee.basic?.email || "",
      personal_email: "",
      mobile: employee.basic?.phone || "",
      phone_number: employee.basic?.phone || "",
      department: employee.basic?.department || "",
      department_id: "",
      designation: employee.basic?.designation || "",
      role: employee.basic?.designation || "",
      designation_id: "",
      address: "",

      // financial
      bankAccount: employee.financial?.bank_account || "",
      bank_account: employee.financial?.bank_account || "",
      bankName: employee.financial?.bank_name || "",
      ifsc: employee.financial?.ifsc || "",
      pan: employee.financial?.pan || "",
      pan_number: employee.financial?.pan || "",
      uan: employee.financial?.uan || "",
      uan_number: employee.financial?.uan || "",

      // assets
      accessCard: employee.assets?.[0]?.access_card || "",
      access_card: employee.assets?.[0]?.access_card || "",
      laptopAssetId: employee.assets?.[0]?.laptop_id || "",
      laptop_id: employee.assets?.[0]?.laptop_id || "",
      assetStatus: employee.assets?.[0]?.status || "",
      additionalAssets: employee.assets || [],
      assets: employee.assets || [],

      // files
      documents: employee.documents || [],
      payslips: employee.payslips || [],

      photo: employee.basic?.photo || null,

      // fallback for existing component
      leaveInsights: {
        totalLeaves: 0,
        remaining: 0,
        thisQuarter: 0,
        monthlyBreakdown: [],
        leaveTypes: [],
      },
    };
  }, [employee]);

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const getRoleColor = (role) => {
    switch (role) {
      case "Software Engineer":
        return "bg-blue-100 text-blue-700";
      case "Designer":
        return "bg-pink-100 text-pink-700";
      case "Manager":
        return "bg-yellow-100 text-yellow-700";
      case "Accountant":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const onDelete = async () => {
    await handleDeleteEmployee(id);
  };

  const onEditSubmit = async (updatedValues) => {
    await handleUpdateEmployee(id, {
      name: updatedValues.name,
      phone_number: updatedValues.phone_number || updatedValues.mobile,
      address: updatedValues.address,
      company_email: updatedValues.company_email,
      personal_email: updatedValues.personal_email,
      designation_id: updatedValues.designation_id,
      department_id: updatedValues.department_id,
      password: updatedValues.password,
      bank_account: updatedValues.bank_account || updatedValues.bankAccount,
      pan_number: updatedValues.pan_number || updatedValues.pan,
      uan_number: updatedValues.uan_number || updatedValues.uan,
      access_card: updatedValues.access_card || updatedValues.accessCard,
      laptop_id: updatedValues.laptop_id || updatedValues.laptopAssetId,
      assets: updatedValues.assets || updatedValues.additionalAssets,
      photo: updatedValues.photo,
    });
  };

  if (loading) {
    return <div className="p-6 text-sm text-slate-500">Loading employee...</div>;
  }

  if (error) {
    return (
      <div className="p-6">
        <h1 className="text-lg font-semibold text-red-600">{error}</h1>
        <button
          onClick={() => router.push("/employees")}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back
        </button>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="p-6">
        <h1 className="text-lg font-semibold">Employee not found</h1>
        <button
          onClick={() => router.push("/employees")}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900">
          Employee Profile
        </h1>

        <div className="flex gap-2">
          <button
            onClick={() => setOpenEditForm(true)}
            className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            <Pencil size={16} />
            Edit
          </button>

          <button
            onClick={onDelete}
            disabled={deleteLoading}
            className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-70"
          >
            <Trash2 size={16} />
            {deleteLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {deleteError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {deleteError}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-6">
          {mappedEmployee.photo ? (
            <img
              src={mappedEmployee.photo.replace(/\\/g, "/")}
              alt={mappedEmployee.name}
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold text-blue-600">
              {getInitials(mappedEmployee.name)}
            </div>
          )}

          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-slate-900">
              {mappedEmployee.name}
            </h2>

            <p className="text-sm text-slate-500">
              {mappedEmployee.employeeId} · {mappedEmployee.email}
            </p>

            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getRoleColor(
                mappedEmployee.role
              )}`}
            >
              {mappedEmployee.role}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Personal Details">
          <DetailRow label="Employee ID" value={mappedEmployee.employeeId} />
          <DetailRow label="Full Name" value={mappedEmployee.name} />
          <DetailRow label="Mobile" value={mappedEmployee.mobile} />
          <DetailRow label="Department" value={mappedEmployee.department} />
          <DetailRow label="Designation" value={mappedEmployee.designation} />
          <DetailRow label="Address" value={mappedEmployee.address} />
        </Section>

        <Section title="Financial Details">
          <DetailRow label="Bank Account" value={mappedEmployee.bankAccount} />
          <DetailRow label="Bank Name" value={mappedEmployee.bankName} />
          <DetailRow label="IFSC" value={mappedEmployee.ifsc} />
          <DetailRow label="PAN Number" value={mappedEmployee.pan} />
          <DetailRow label="UAN / PF Number" value={mappedEmployee.uan} />
        </Section>
      </div>

      <Section title="Assets">
        <DetailRow label="Access Card" value={mappedEmployee.accessCard} />
        <DetailRow label="Laptop ID" value={mappedEmployee.laptopAssetId} />
        <DetailRow label="Asset Status" value={mappedEmployee.assetStatus} />
      </Section>

      <Section
        title="Documents"
        icon={<FileText size={18} className="text-slate-600" />}
      >
        {mappedEmployee.documents?.length > 0 ? (
          mappedEmployee.documents.map((doc, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b py-3 text-sm"
            >
              <div>
                <p className="font-medium text-slate-900">{doc.type}</p>
                <p className="text-slate-500">{doc.file}</p>
              </div>

              <div className="flex gap-4">
                <button className="text-slate-600 hover:text-slate-900">
                  <Eye size={16} />
                </button>

                <button className="text-slate-600 hover:text-slate-900">
                  <Download size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">No documents available</p>
        )}
      </Section>

      {/* <Section title="Payslips">
        {mappedEmployee.payslips?.length > 0 ? (
          mappedEmployee.payslips.map((slip, index) => (
            <div
              key={slip.id || index}
              className="flex items-center justify-between border-b py-3 text-sm"
            >
              <div>
                <p className="font-medium text-slate-900">{slip.month}</p>
                <p className="text-slate-500">{slip.file}</p>
              </div>

              <div className="flex gap-4">
                <button className="text-slate-600 hover:text-slate-900">
                  <Eye size={16} />
                </button>

                <button className="text-slate-600 hover:text-slate-900">
                  <Download size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">No payslips available</p>
        )}
      </Section> */}

      <LeaveInsights leaveInsights={mappedEmployee.leaveInsights} />

      {openEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <button
              onClick={() => setOpenEditForm(false)}
              className="absolute right-4 top-4 rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={18} />
            </button>

            <AddEmployeePage
              employeeData={mappedEmployee}
              isEditMode={true}
              onSubmit={onEditSubmit}
              loading={updateLoading}
            />
          </div>
        </div>
      )}

      {updateError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {updateError}
        </div>
      )}
    </div>
  );
}

function Section({ title, children, icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      </div>

      <div className="space-y-3">{children}</div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-900">{value || "-"}</span>
    </div>
  );
}