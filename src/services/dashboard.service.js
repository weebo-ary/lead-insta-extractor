import { supabaseAdmin } from "@/lib/supabaseServer";

export async function getDashboardStats() {
  const [{ count: runsCount }, { count: leadsCount }] = await Promise.all([
    supabaseAdmin
      .from("lead_runs")
      .select("*", { count: "exact", head: true }),

    supabaseAdmin
      .from("leads")
      .select("*", { count: "exact", head: true }),
  ]);

  const { count: hotLeads } = await supabaseAdmin
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("lead_temperature", "Hot");

  return {
    totalRuns: runsCount || 0,
    totalLeads: leadsCount || 0,
    hotLeads: hotLeads || 0,
  };
}