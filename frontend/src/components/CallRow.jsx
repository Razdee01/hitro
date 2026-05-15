import { MoreVertical } from "lucide-react";
import { formatCallTime } from "../utils/formatters";

export default function CallRow({ call }) {
  const initial = call.client?.[0]?.toUpperCase() || "C";

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-b-0">
      {/* Left — avatar + call info */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-400 to-violet-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          {initial}
        </div>

        {/* Name + progress bars */}
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {call.description || call.client}
          </p>
          {/* Decorative bars like in Figma */}
          <div className="flex gap-1 mt-1">
            <div className="w-4 h-1 rounded-full bg-violet-600" />
            <div className="w-4 h-1 rounded-full bg-gray-200" />
            <div className="w-4 h-1 rounded-full bg-gray-200" />
          </div>
        </div>
      </div>

      {/* Right — time + menu */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">
          {formatCallTime(call.started_at)}
        </span>
        <button className="btn btn-ghost btn-xs btn-circle text-gray-400 hover:text-gray-600">
          <MoreVertical size={14} />
        </button>
      </div>
    </div>
  );
}
