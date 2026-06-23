"use client";

import { useEffect, useState } from "react";
import SearchRunForm from "@/components/runs/SearchRunForm";
import RunsTable from "@/components/runs/RunsTable";
import DashboardStats from "@/components/dashboard/DashboardStats";

export default function DashboardPage() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchRuns() {
  try {
    setLoading(true);

    const res = await fetch("/api/runs");
    const result = await res.json();

    if (result.success) {
      setRuns(result.data);
    }
  } catch (error) {
    console.error("Failed to fetch runs:", error);
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  async function loadRuns() {
    await fetchRuns();
  }

  loadRuns();
}, []);

  function handleRunCreated(newRun) {
    setRuns((prev) => [newRun, ...prev]);
  }

  return (
      <div className="mx-auto max-w-7xl space-y-6">
        <div className = "text-center">
          <h1 className="text-2xl font-bold"><span className = "text-red-600 text-7xl">Flix</span>Extractor</h1>
          <p className="text-sm text-gray-500">
            Create and manage public business lead research runs.
          </p>
        </div>

        <DashboardStats />

        <SearchRunForm onRunCreated={handleRunCreated} />

        {loading ? (
          <p className="text-sm text-gray-500">Loading runs...</p>
        ) : (
          <RunsTable runs={runs} />
        )}
      </div>
  );
}