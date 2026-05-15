import { Phone, Clock, Sparkles, Calendar } from "lucide-react";
import StatCard from "../components/StatCard";
import RecentCalls from "../components/RecentCalls";
import { formatDuration, formatLastSession } from "../utils/formatters";

function PhoneStatIcon() {
  return (
    <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center">
      <Phone size={16} className="text-red-500" />
    </div>
  );
}

function ClockStatIcon() {
  return (
    <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center">
      <Clock size={16} className="text-green-500" />
    </div>
  );
}

function SparkleStatIcon() {
  return (
    <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center">
      <Sparkles size={16} className="text-orange-500" />
    </div>
  );
}

function CalendarStatIcon() {
  return (
    <div className="w-9 h-9 rounded-full bg-violet-100 flex items-center justify-center">
      <Calendar size={16} className="text-violet-500" />
    </div>
  );
}

export default function Dashboard({ profile, stats, calls }) {
  return (
    <main className="flex-1 overflow-y-auto p-5">
      {/* Greeting row */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Hi, {profile?.firstName || "there"} 👋 Welcome to Hintro
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Ready to make your next call smarter?
          </p>
        </div>

        <button className="btn btn-neutral btn-sm rounded-lg font-semibold">
          Start New Call
        </button>
      </div>

      {/* Stats row */}
      <div className="flex flex-wrap gap-3 mb-5">
        <StatCard
          icon={<PhoneStatIcon />}
          label="Total Sessions"
          value={stats?.totalSessions ?? 0}
        />
        <StatCard
          icon={<ClockStatIcon />}
          label="Average Duration"
          value={formatDuration(stats?.averageDuration)}
        />
        <StatCard
          icon={<SparkleStatIcon />}
          label="AI Used"
          value={
            stats?.totalAIInteractions
              ? `${stats.totalAIInteractions} times`
              : "0"
          }
        />
        <StatCard
          icon={<CalendarStatIcon />}
          label="Last Session"
          value={formatLastSession(stats?.lastSession)}
        />
      </div>

      {/* Recent calls */}
      <RecentCalls calls={calls} />
    </main>
  );
}
