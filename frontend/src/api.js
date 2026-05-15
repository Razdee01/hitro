const BASE_URL = "http://localhost:3001";
const USER_ID = "u2";
const headers = { "x-user-id": USER_ID };

export const api = {
  getProfile:     () => fetch(`${BASE_URL}/api/auth/profile`, { headers }).then(r => r.json()),
  getDashboard:   () => fetch(`${BASE_URL}/api/auth/dashboard`, { headers }).then(r => r.json()),
  getStats:       () => fetch(`${BASE_URL}/api/call-sessions/stats`, { headers }).then(r => r.json()),
  getCallHistory: (limit = 10) => fetch(`${BASE_URL}/api/call-sessions?limit=${limit}`, { headers }).then(r => r.json()),
};
