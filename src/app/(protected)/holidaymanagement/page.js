// "use client";

// import { useState } from "react";
// import { Plus, Trash2, X } from "lucide-react";
// import Table from "@/app/components/table/table";

// export default function HolidaysPage() {
//   const [openModal, setOpenModal] = useState(false);

//   const columns = ["Date", "Name", "Type", "Description", "Actions"];

//   const holidays = [
//     {
//       id: 1,
//       date: "2026-01-26",
//       name: "Republic Day",
//       type: "Public",
//       description:
//         "National holiday celebrating the adoption of the Constitution",
//     },
//     {
//       id: 2,
//       date: "2026-03-17",
//       name: "Holi",
//       type: "Festival",
//       description: "Festival of colors",
//     },

//   ];

//   const getBadge = (type) => {
//     if (type === "Public") {
//       return "bg-orange-100 text-orange-700 border border-orange-200";
//     }

//     if (type === "Festival") {
//       return "bg-purple-100 text-purple-700 border border-purple-200";
//     }

//     return "bg-slate-100 text-slate-700 border border-slate-200";
//   };

//   return (
//     <>
//       <div className="space-y-6">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-xl font-bold text-slate-900">
//               Holiday Management
//             </h1>
//             <p className="text-sm text-slate-500">Manage company holidays</p>
//           </div>

//           <button
//             type="button"
//             onClick={() => setOpenModal(true)}
//             className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
//           >
//             <Plus size={16} />
//             Add Holiday
//           </button>
//         </div>

//         <Table columns={columns}>
//           {holidays.map((holiday) => (
//             <tr key={holiday.id} className="border-b border-slate-100">
//               <td className="w-[160px] min-w-[160px] px-6 py-4 whitespace-nowrap align-top">
//                 {holiday.date}
//               </td>

//               <td className="w-[220px] min-w-[220px] px-6 py-4 font-semibold align-top">
//                 {holiday.name}
//               </td>

//               <td className="w-[140px] min-w-[140px] px-6 py-4 whitespace-nowrap align-top">
//                 <span
//                   className={`inline-block rounded-full px-3 py-1 text-sm ${getBadge(
//                     holiday.type
//                   )}`}
//                 >
//                   {holiday.type}
//                 </span>
//               </td>

//               <td className="px-6 py-4 text-slate-500 align-top">
//                 <div className="min-w-[320px]">
//                   {holiday.description}
//                 </div>
//               </td>

//               <td className="w-[100px] min-w-[100px] px-6 py-4 whitespace-nowrap align-top">
//                 <button
//                   type="button"
//                   className="text-red-500 transition hover:text-red-700"
//                 >
//                   <Trash2 size={18} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </Table>
//       </div>

//       {openModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

//           <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">

//             {/* Header */}
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-lg font-semibold text-slate-900">
//                 Add Holiday
//               </h2>

//               <button
//                 onClick={() => setOpenModal(false)}
//                 className="text-slate-500 hover:text-slate-700"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* Form */}
//             <form className="space-y-4">

//               <div>
//                 <label className="text-sm text-slate-600">Date</label>
//                 <input
//                   type="date"
//                   className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="text-sm text-slate-600">Category</label>
//                 <select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
//                   <option>Select category</option>
//                   <option>Public</option>
//                   <option>Festival</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="text-sm text-slate-600">Holiday Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Diwali"
//                   className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
//                 />
//               </div>

//               <div>
//                 <label className="text-sm text-slate-600">Description</label>
//                 <textarea
//                   rows="3"
//                   placeholder="Brief description"
//                   className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
//                 />
//               </div>

//               <button
//                 type="button"
//                 className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
//               >
//                 Add Holiday
//               </button>

//             </form>
//           </div>
//         </div>

//       )}
//     </>
//   );
// }




"use client";

import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import Table from "@/app/components/table/table";
import useHolidays from "@/app/hooks/useholiday";

export default function HolidaysPage() {
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    type: "",
    name: "",
    description: "",
  });

  const {
    holidays,
    loading,
    submitting,
    error,
    addHoliday,
    removeHoliday,
  } = useHolidays();

  const columns = ["Date", "Name", "Type", "Description", "Actions"];

  const getBadge = (type) => {
    if (type === "Public" || type === "public") {
      return "bg-orange-100 text-orange-700 border border-orange-200";
    }

    if (type === "Festival" || type === "festival") {
      return "bg-purple-100 text-purple-700 border border-purple-200";
    }

    return "bg-slate-100 text-slate-700 border border-slate-200";
  };

  const formatType = (type) => {
    if (type === "Public" || type === "public") {
      return "Public";
    }

    if (type === "Festival" || type === "festival") {
      return "Festival";
    }

    return type || "-";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      date: "",
      type: "",
      name: "",
      description: "",
    });
  };

  const handleAddHoliday = async (e) => {
    e.preventDefault();

    const payload = {
      date: formData.date,
      type: formData.type,
      name: formData.name,
      description: formData.description,
    };

    const result = await addHoliday(payload);

    if (result.success) {
      resetForm();
      setOpenModal(false);
    }
  };

  const handleDeleteHoliday = async (holidayId) => {
    await removeHoliday(holidayId);
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Holiday Management
            </h1>
            <p className="text-sm text-slate-500">Manage company holidays</p>
          </div>

          <button
            type="button"
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={16} />
            Add Holiday
          </button>
        </div>

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
            Loading holidays...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 shadow-sm">
            {error}
          </div>
        )}

        {!loading && (
          <Table columns={columns}>
            {holidays.length > 0 ? (
              holidays.map((holiday) => (
                <tr key={holiday.id} className="border-b border-slate-100">
                  <td className="w-[160px] min-w-[160px] px-6 py-4 whitespace-nowrap align-top">
                    {holiday.date}
                  </td>

                  <td className="w-[220px] min-w-[220px] px-6 py-4 font-semibold align-top">
                    {holiday.name}
                  </td>

                  <td className="w-[140px] min-w-[140px] px-6 py-4 whitespace-nowrap align-top">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-sm ${getBadge(
                        holiday.type
                      )}`}
                    >
                      {formatType(holiday.type)}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-slate-500 align-top">
                    <div className="min-w-[320px]">
                      {holiday.description || "-"}
                    </div>
                  </td>

                  <td className="w-[100px] min-w-[100px] px-6 py-4 whitespace-nowrap align-top">
                    <button
                      type="button"
                      onClick={() => handleDeleteHoliday(holiday.id)}
                      disabled={submitting}
                      className="text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  No holidays found
                </td>
              </tr>
            )}
          </Table>
        )}
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Add Holiday
              </h2>

              <button
                type="button"
                onClick={() => {
                  setOpenModal(false);
                  resetForm();
                }}
                className="text-slate-500 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleAddHoliday}>
              <div>
                <label className="text-sm text-slate-600">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-600">Category</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Public">Public</option>
                  <option value="Festival">Festival</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-slate-600">Holiday Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Diwali"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-600">Description</label>
                <textarea
                  rows="3"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief description"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Adding..." : "Add Holiday"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}