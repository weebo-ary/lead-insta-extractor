import { supabaseAdmin } from "@/lib/supabaseServer";

export async function createRun({ keyword, location, max_profiles = 50 }) {
  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .insert([
      {
        keyword,
        location,
        max_profiles,
        status: "queued",
        progress: 0,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function getRuns() {
  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data;
}

export async function getRunById(id) {
  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function updateRun(id, payload) {
  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function incrementLeadsFound(runId) {
  const run = await getRunById(runId);

  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .update({
      leads_found: (run.leads_found || 0) + 1,
    })
    .eq("id", runId)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function updateRunStatus(runId, status) {
  return await updateRun(runId, { status });
}

export async function updateRunProgress(runId, progress) {
  return await updateRun(runId, { progress });
}

export async function incrementProfilesScanned(runId) {
  const run = await getRunById(runId);

  const profilesScanned = (run.profiles_scanned || 0) + 1;
  const maxProfiles = run.max_profiles || 50;

  const progress = Math.min(
    100,
    Math.round((profilesScanned / maxProfiles) * 100)
  );

  const { data, error } = await supabaseAdmin
    .from("lead_runs")
    .update({
      profiles_scanned: profilesScanned,
      progress,
    })
    .eq("id", runId)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data;
}