import { useState, useEffect } from "react";
import { fetchProfile, fetchStats, fetchCallHistory } from "../api/index.js";

export function useDashboard(userId) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    const loadData = async () => {
      setLoading(true);

      try {
        const [profileData, statsData, historyData] = await Promise.all([
          fetchProfile(userId),
          fetchStats(userId),
          fetchCallHistory(userId, 10),
        ]);

        if (cancelled) return;

        setProfile(profileData);
        setStats(statsData);
        setCalls(historyData.callSessions || []);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(err.message || "Something went wrong");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (!userId) {
    return {
      profile: null,
      stats: null,
      calls: [],
      loading: false,
      error: null,
    };
  }

  return { profile, stats, calls, loading, error };
}
