// "use client";

// import { useRouter } from "next/navigation";

// export default function EmployeePayslipsPage() {

//   const router = useRouter();

//   // Dummy data (later replace with API)
//   const employee = {
//     name: "Rahul Sharma",
//     employeeId: "EMP001",
//     department: "Engineering",
//   };

//   const payslips = [
//     {
//       id: 1,
//       month: "February 2026",
//       uploadedDate: "2026-03-01",
//     },
//     {
//       id: 2,
//       month: "January 2026",
//       uploadedDate: "2026-02-01",
//     },
//   ];

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           {/* <button
//             onClick={() => router.back()}
//             className="mb-1 text-lg text-blue-600"
//           >
//             Back
//           </button> */}

//           <h1 className="text-xl font-bold">
//             Payslips — {employee.name}
//           </h1>

//           <p className="text-sm text-slate-500">
//             {employee.employeeId}  {employee.department}
//           </p>
//         </div>

//         <button className="rounded-xl bg-blue-600 px-4 py-2 text-white">
//           Upload Payslip
//         </button>
//       </div>

//       {/* Payslips List */}
//       <div className="space-y-4">
//         {payslips.map((p) => (
//           <div
//             key={p.id}
//             className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm"
//           >
//             <div>
//               <h2 className="font-semibold">{p.month}</h2>
//               <p className="text-sm text-slate-500">
//                 Uploaded: {p.uploadedDate}
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <button className="px-4 py-2 border border-slate-200  hover:bg-slate-100 rounded-lg">
//                 Edit
//               </button>

//               <button className="px-4 py-2 border border-slate-200  hover:bg-slate-100 rounded-lg">
//                 Download
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, Pencil, Download } from "lucide-react";
import ReasonModal from "@/app/components/reasonmodel";

export default function EmployeePayslipsPage() {
  const router = useRouter();

  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingPayslip, setEditingPayslip] = useState(null);

  const employee = {
    name: "Rahul Sharma",
    employeeId: "EMP001",
    department: "Engineering",
  };

  const [payslips, setPayslips] = useState([
    {
      id: 1,
      month: "February 2026",
      uploadedDate: "2026-03-26",
      fileName: "payslip_feb_2026_v2.pdf",
    },
    {
      id: 2,
      month: "February 2026",
      uploadedDate: "2026-03-01",
      fileName: "payslip_feb_2026.pdf",
    },
    {
      id: 3,
      month: "January 2026",
      uploadedDate: "2026-02-01",
      fileName: "payslip_jan_2026.pdf",
    },
  ]);

  const resetForm = () => {
    setSelectedMonth("");
    setSelectedFile(null);
    setEditingPayslip(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
  };

  const handleOpenUploadModal = () => {
    resetForm();
    setOpenUploadModal(true);
  };

  const handleCloseUploadModal = () => {
    setOpenUploadModal(false);
    resetForm();
  };

  const handleOpenEditModal = (payslip) => {
    setEditingPayslip(payslip);
    setSelectedMonth(payslip.month);
    setSelectedFile(null);
    setOpenEditModal(true);
  };

  const handleCloseEditModal = () => {
    setOpenEditModal(false);
    resetForm();
  };

  const handleUploadPayslip = () => {
    if (!selectedMonth || !selectedFile) {
      alert("Please select month and choose PDF file");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    const newPayslip = {
      id: Date.now(),
      month: selectedMonth,
      uploadedDate: today,
      fileName: selectedFile.name,
    };

    setPayslips((prev) => [newPayslip, ...prev]);
    handleCloseUploadModal();
  };

  const handleUpdatePayslip = () => {
    if (!editingPayslip || !selectedMonth) {
      alert("Please select month");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    setPayslips((prev) =>
      prev.map((item) =>
        item.id === editingPayslip.id
          ? {
              ...item,
              month: selectedMonth,
              uploadedDate: today,
              fileName: selectedFile ? selectedFile.name : item.fileName,
            }
          : item
      )
    );

    handleCloseEditModal();
  };

  return (
    <div className="space-y-6 px-1 py-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <button
            onClick={() => router.back()}
            className="mb-4 inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <h1 className="text-2xl font-semibold text-slate-900">
            Payslips — {employee.name}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {employee.employeeId} · {employee.department}
          </p>
        </div>

        <button
          onClick={handleOpenUploadModal}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          <Upload className="h-4 w-4" />
          Upload Payslip
        </button>
      </div>

      <div className="space-y-4">
        {payslips.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {p.month}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Uploaded: {p.uploadedDate}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleOpenEditModal(p)}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </button>

              <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                <Download className="h-4 w-4" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      <ReasonModal
        open={openUploadModal}
        title="Upload Payslip"
        buttonText="Upload Payslip"
        buttonClassName="bg-blue-600 hover:bg-blue-700"
        onClose={handleCloseUploadModal}
        onSubmit={handleUploadPayslip}
      >
        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              Month <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-10 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select month</option>
                <option value="January 2026">January 2026</option>
                <option value="February 2026">February 2026</option>
                <option value="March 2026">March 2026</option>
                <option value="April 2026">April 2026</option>
                <option value="May 2026">May 2026</option>
                <option value="June 2026">June 2026</option>
                <option value="July 2026">July 2026</option>
                <option value="August 2026">August 2026</option>
                <option value="September 2026">September 2026</option>
                <option value="October 2026">October 2026</option>
                <option value="November 2026">November 2026</option>
                <option value="December 2026">December 2026</option>
              </select>

              <svg
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 8l4 4 4-4" />
              </svg>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              PDF File <span className="text-red-500">*</span>
            </label>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
              <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100">
                
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-sm text-slate-500">
                {selectedFile ? selectedFile.name : "No file chosen"}
              </p>
            </div>
          </div>
        </div>
      </ReasonModal>

      <ReasonModal
        open={openEditModal}
        title="Edit Payslip"
        buttonText="Update Payslip"
        buttonClassName="bg-blue-600 hover:bg-blue-700"
        onClose={handleCloseEditModal}
        onSubmit={handleUpdatePayslip}
      >
        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              Month <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-10 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select month</option>
                <option value="January 2026">January 2026</option>
                <option value="February 2026">February 2026</option>
                <option value="March 2026">March 2026</option>
                <option value="April 2026">April 2026</option>
                <option value="May 2026">May 2026</option>
                <option value="June 2026">June 2026</option>
                <option value="July 2026">July 2026</option>
                <option value="August 2026">August 2026</option>
                <option value="September 2026">September 2026</option>
                <option value="October 2026">October 2026</option>
                <option value="November 2026">November 2026</option>
                <option value="December 2026">December 2026</option>
              </select>

              <svg
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 8l4 4 4-4" />
              </svg>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-900">
              PDF File
            </label>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
              <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100">
                
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-sm text-slate-500">
                {selectedFile ? selectedFile.name : "No file chosen"}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Current: {editingPayslip?.fileName || "No current file"}
              </p>
            </div>
          </div>
        </div>
      </ReasonModal>
    </div>
  );
}