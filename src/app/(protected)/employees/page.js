"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Eye, X } from "lucide-react";
import Table from "@/app/components/table/table";
import AddEmployeePage from "@/app/components/employeeform";
import useEmployees from "@/app/hooks/useemployee";
import useCreateEmployee from "@/app/hooks/usecreateemployee";
import EmptyState from "@/app/components/table/emptytable";

export default function EmployeesPage() {
  const router = useRouter();
  const [openForm, setOpenForm] = useState(false);

  const { employees, loading, error, refetch } = useEmployees();

  const {
    loading: createLoading,
    error: createError,
    handleCreateEmployee,
  } = useCreateEmployee(async () => {
    setOpenForm(false);
    await refetch();
  });

  const columns = [
    "Name",
    "Email",
    "ID",
    "Department",
    "Status",
    "Role",
    "Actions",
  ];

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const getRoleColor = (role) => {
    switch (role) {
      case "Software Engineer":
        return "bg-blue-100 text-blue-600";
      case "Manager":
        return "bg-yellow-100 text-yellow-700";
      case "Accountant":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const getStatusColour = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";
      case "Inactive":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const handleView = (employeeId) => {
    router.push(`/employees/${employeeId}`);
  };

  const handleAddEmployee = async (newEmployee) => {
    const response = await handleCreateEmployee({
      employee_code: newEmployee.employee_code || "",
      name: newEmployee.name || "",
      phone_number: newEmployee.phone_number || "",
      address: newEmployee.address || "",
      company_email: newEmployee.company_email || "",
      personal_email: newEmployee.personal_email || "",
      designation_id: newEmployee.designation_id || "",
      department_id: newEmployee.department_id || "",
      password: newEmployee.password || "",
      role: newEmployee.role || "",
      bank_account: newEmployee.bank_account || "",
      pan_number: newEmployee.pan_number || "",
      uan_number: newEmployee.uan_number || "",
      access_card: newEmployee.access_card || "",
      laptop_id: newEmployee.laptop_id || "",
      assets: newEmployee.assets || "",
      photo: newEmployee.photo || null,
    });

    return response;
  };

  const renderAvatar = (emp) => {
    const photoUrl = emp?.photo ? emp.photo.replace(/\\/g, "/") : "";

    if (photoUrl) {
      return (
        <img
          src={photoUrl}
          alt={emp.name}
          className="h-9 w-9 rounded-full object-cover"
        />
      );
    }

    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
        {getInitials(emp.name)}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Employees</h1>
          <p className="mt-2 text-sm text-slate-500">
            {loading ? "Loading..." : `${employees.length} team members`}
          </p>
        </div>

        <button
          onClick={() => setOpenForm(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Employee
        </button>
      </div>

      {(error || createError) && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error || createError}
        </div>
      )}

      <Table columns={columns}>

        {loading ? (
          <EmptyState
            colSpan={columns.length}
            message="Loading employees..."
          />
        ) : employees.length > 0 ? (
          employees.map((emp) => (
            <tr key={emp.id} className="border-b border-slate-100">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  {renderAvatar(emp)}
                  <span className="font-medium text-slate-900">{emp.name}</span>
                </div>
              </td>

              <td className="px-2 py-4 text-slate-600">{emp.email}</td>
              <td className="px-2 py-4 text-slate-700">{emp.employee_code}</td>
              <td className="px-5 py-4 text-slate-700">{emp.department}</td>

              <td className="px-2 py-4">
                <span
                  className={`rounded-full px-2 py-1 text-sm font-semibold ${getStatusColour(
                    emp.status
                  )}`}
                >
                  {emp.status}
                </span>
              </td>

              <td className="px-2 py-4">
                <span
                  className={`rounded-full px-2 py-1 text-sm font-semibold ${getRoleColor(
                    emp.designation
                  )}`}
                >
                  {emp.designation}
                </span>
              </td>

              <td className="px-2 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleView(emp.id)}
                    className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-sm hover:bg-slate-50"
                  >
                    <Eye size={14} />
                    View
                  </button>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <EmptyState
            colSpan={columns.length}
            message="No employees found"
          />
        )}


      </Table>

      {openForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <button
              onClick={() => setOpenForm(false)}
              className="absolute right-4 top-4 z-10 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
            </button>

            <AddEmployeePage
              onSubmit={handleAddEmployee}
              loading={createLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}