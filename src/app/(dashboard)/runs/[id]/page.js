"use client";
import { useEffect, useState, use } from "react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import LeadsTable from "@/components/leads/LeadsTable";

export default function RunDetailsPage({ params }) {
  const { id } = use(params);
  const [run, setRun] = useState(null);
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    async function loadRun() {
      const res = await fetch(`/api/runs/${id}`);
      const result = await res.json();
      const leadsRes = await fetch(`/api/runs/${id}/leads`);
      const leadsResult = await leadsRes.json();

      if (leadsResult.success) {
        setLeads(leadsResult.data);
      }

      if (result.success) setRun(result.data);
      setLoading(false);
    }

    loadRun();
  }, [id]);

  if (loading) return <p className="text-sm text-gray-500">Loading run...</p>;
  if (!run) return <p className="text-sm text-red-500">Run not found.</p>;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Run Details</h1>
        <p className="text-sm text-gray-500">{run.id}</p>
      </div>

      <Card>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500">Keyword</p>
            <p className="font-semibold">{run.keyword}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-semibold">{run.location}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <Badge>{run.status}</Badge>
          </div>

          <div>
            <p className="text-sm text-gray-500">Progress</p>
            <p className="font-semibold">{run.progress || 0}%</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Profiles Scanned</p>
            <p className="font-semibold">
              {run.profiles_scanned || 0}/{run.max_profiles || 50}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Leads Found</p>
            <p className="font-semibold">{run.leads_found || 0}</p>
          </div>
        </div>
      </Card>
      <LeadsTable leads={leads} />
    </div>
  );
}
