export default function StatCard({ title, value, icon, iconBg }) {
  const Icon = icon;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-200">

      {/* Text Section */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          {value}
        </h3>
      </div>

      {/* Icon Section */}
      <div
        className={`h-12 w-12 rounded-xl flex items-center justify-center ${iconBg}`}
      >
        <Icon className="text-slate-700" size={20} />
      </div>

    </div>
  );
}