// "use client";

// export default function ConfirmModel({
//   open,
//   title,
//   message,
//   cancelText = "Cancel",
//   confirmText = "Confirm",
//   confirmClassName = "bg-blue-600 hover:bg-blue-700",
//   onClose,
//   onConfirm,
// }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50">
//       <div className="w-[420px] max-w-[90vw] rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
//         <div className="space-y-2">
//           <h2 className="text-lg font-semibold text-slate-900">{title}</h2>

//           <p className="text-sm text-slate-500">{message}</p>
//         </div>

//         <div className="mt-6 flex justify-end gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
//           >
//             {cancelText}
//           </button>

//           <button
//             type="button"
//             onClick={onConfirm}
//             className={`h-10 rounded-md px-4 text-sm font-medium text-white ${confirmClassName}`}
//           >
//             {confirmText}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }





"use client";

export default function ConfirmModel({
  open,
  title,
  message,
  cancelText = "Cancel",
  confirmText = "Confirm",
  confirmClassName = "bg-blue-600 hover:bg-blue-700",
  onClose,
  onConfirm,
}) {
  if (!open) return null;

  const getButtonBg = () => {
    if (confirmClassName.includes("red")) return "#dc2626";
    if (confirmClassName.includes("green")) return "#16a34a";
    return "#2563eb";
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50">
      <div className="w-[420px] max-w-[90vw] rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>

          <p className="text-sm text-slate-500">{message}</p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-md px-4 text-sm font-medium"
            style={{
              backgroundColor: getButtonBg(),
              color: "#ffffff",
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
























