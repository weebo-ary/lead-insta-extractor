"use client";

import { useEffect, useState } from "react";
import RunsTable from "@/components/runs/RunsTable";

export default function RunsPage() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  let ignore = false;

  async function loadRuns() {
    try {
      const res = await fetch("/api/runs");
      const result = await res.json();

      if (!ignore && result.success) {
        setRuns(result.data);
      }
    } catch (error) {
      if (!ignore) {
        console.error("Failed to fetch runs:", error);
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  }

  loadRuns();

  return () => {
    ignore = true;
  };
}, []);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Runs</h1>
        <p className="text-sm text-gray-500">
          View all Instagram lead research runs.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading runs...</p>
      ) : (
        <RunsTable runs={runs} />
      )}
    </div>
  );
}