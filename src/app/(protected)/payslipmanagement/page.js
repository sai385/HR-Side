

"use client";

import { useRouter } from "next/navigation";
import Table from "@/app/components/table/table";

export default function PayslipsPage() {
  const router = useRouter();

  const columns = ["Employee Name", "Employee ID", "Department", "Action"];

  const employees = [
    {
      id: 1,
      name: "Rahul Sharma",
      employeeId: "EMP001",
      department: "Engineering",
    },
    // more...
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Payslips Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload and manage employee payslips
        </p>
      </div>

      <Table columns={columns}>
        {employees.map((employee) => (
          <tr key={employee.id} className="border-b border-slate-200">
            <td className="px-6 py-5 font-semibold">{employee.name}</td>
            <td className="px-6 py-5">{employee.employeeId}</td>
            <td className="px-6 py-5">{employee.department}</td>

            <td className="px-6 py-5">
              <button
                onClick={() =>
                  router.push(`/payslipmanagement/${employee.employeeId}`)
                }
                className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-slate-100"
              >
                Manage Payslips
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}