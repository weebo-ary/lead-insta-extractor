"use client";

import { useEffect, useState, useCallback } from "react";
import StatsCard from "./StatsCard";

export default function DashboardStats() {
  const [stats, setStats] = useState({
    totalRuns: 0,
    totalLeads: 0,
    hotLeads: 0,
  });

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/dashboard/stats");
      const result = await res.json();

      if (result.success) {
        setStats(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadStats() {
      if (!ignore) {
        await fetchStats();
      }
    }

    loadStats();

    const interval = setInterval(() => {
      if (!ignore) {
        fetchStats();
      }
    }, 5000);

    return () => {
      ignore = true;
      clearInterval(interval);
    };
  }, [fetchStats]);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatsCard title="Total Runs" value={stats.totalRuns} />
      <StatsCard title="Total Leads" value={stats.totalLeads} />
      <StatsCard title="Hot Leads" value={stats.hotLeads} />
    </div>
  );
}