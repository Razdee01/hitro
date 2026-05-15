import { PhoneOff } from "lucide-react";
import CallRow from "./CallRow";
import { groupCallsByDate } from "../utils/formatters";

// Empty state — shown when u1 (no calls yet)
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      {/* Icon box */}
      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
        <PhoneOff size={24} className="text-gray-400" />
      </div>

      <p className="text-sm font-semibold text-gray-700 mb-1">
        No Recent Calls
      </p>
      <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-4">
        Connect your Google Calendar to schedule meetings, get reminders, and
        join calls directly from Hintro.
      </p>

      <button className="btn btn-outline btn-sm rounded-lg text-xs">
        Start a Call
      </button>
    </div>
  );
}

export default function RecentCalls({ calls }) {
  const grouped = groupCallsByDate(calls);
  const hasCalls = calls.length > 0;

  return (
    <div className="bg-white border border-gray-200 rounded-xl px-5 py-4">
      {/* Section title */}
      <h3 className="text-sm font-semibold text-gray-900 text-center mb-4">
        Recent calls
      </h3>

      {!hasCalls ? (
        <EmptyState />
      ) : (
        grouped.map(([date, dateCalls]) => (
          <div key={date}>
            {/* Date label */}
            <p className="text-xs text-gray-400 font-semibold tracking-wide py-1.5">
              {date}
            </p>

            {/* Call rows for this date */}
            {dateCalls.map((call) => (
              <CallRow key={call._id} call={call} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
