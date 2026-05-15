export default function StatCard({ icon, label, value }) {
  return (
    <div className="flex-1 min-w-32 bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3">
      {/* Icon */}
      <div className="flex-shrink-0">{icon}</div>

      {/* Text */}
      <div>
        <p className="text-xs text-gray-500 mb-0.5">{label}</p>
        <p className="text-base font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
