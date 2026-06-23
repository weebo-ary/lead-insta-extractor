"use client";

import { useEffect, useState } from "react";
import LeadsTable from "@/components/leads/LeadsTable";

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLeads() {
    try {
      setLoading(true);

      const res = await fetch("/api/leads");
      const result = await res.json();

      if (result.success) {
        setLeads(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch leads:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function loadLeads() {
      await fetchLeads();
    }

    loadLeads();
  }, []);

  return (
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-sm text-gray-500">
            View all public business leads collected from research runs.
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">Loading leads...</p>
        ) : (
          <LeadsTable leads={leads} />
        )}
      </div>
  );
}