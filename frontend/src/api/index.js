const BASE_URL = "http://localhost:3001";

function getHeaders(userId) {
  return {
    "x-user-id": userId,
  };
}

export async function fetchProfile(userId) {
  const res = await fetch(`${BASE_URL}/api/auth/profile`, {
    headers: getHeaders(userId),
  });
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

export async function fetchDashboard(userId) {
  const res = await fetch(`${BASE_URL}/api/auth/dashboard`, {
    headers: getHeaders(userId),
  });
  if (!res.ok) throw new Error("Failed to fetch dashboard");
  return res.json();
}

export async function fetchStats(userId) {
  const res = await fetch(`${BASE_URL}/api/call-sessions/stats`, {
    headers: getHeaders(userId),
  });
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function fetchCallHistory(userId, limit = 10) {
  const res = await fetch(`${BASE_URL}/api/call-sessions?limit=${limit}`, {
    headers: getHeaders(userId),
  });
  if (!res.ok) throw new Error("Failed to fetch call history");
  return res.json();
}
