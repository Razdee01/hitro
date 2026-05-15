// Format seconds → "14m 22sec"
export function formatDuration(seconds) {
  if (!seconds || seconds === 0) return "0";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}sec`;
  return `${m}m ${s}sec`;
}

// Format last session date array → "2 days ago"
export function formatLastSession(lastSession) {
  if (!lastSession || lastSession.length === 0) return "-";
  const date = new Date(lastSession[0]);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}

// Format ISO date → "11:00 am"
export function formatCallTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

// Group call sessions by date label → [["April 29th", [...calls]], ...]
export function groupCallsByDate(calls) {
  const groups = {};
  calls.forEach((call) => {
    const date = new Date(call.started_at);
    const label = date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    });
    if (!groups[label]) groups[label] = [];
    groups[label].push(call);
  });
  return Object.entries(groups);
}
