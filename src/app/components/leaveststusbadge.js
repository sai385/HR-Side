export default function LeaveStatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700 border border-yellow-200",
    Approved: "bg-green-100 text-green-700 border border-green-200",
    Rejected: "bg-red-100 text-red-700 border border-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-4 py-1.5 text-sm font-semibold ${
        styles[status] || "bg-slate-100 text-slate-700 border border-slate-200"
      }`}
    >
      {status}
    </span>
  );
}