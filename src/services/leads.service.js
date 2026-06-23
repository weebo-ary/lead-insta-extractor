import { supabaseAdmin } from "@/lib/supabaseServer";
import { incrementLeadsFound } from "./runs.service";

export async function createLead(payload) {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .insert([payload])
    .select()
    .single();

  if (error) throw new Error(error.message);

  if (payload.run_id) {
    await incrementLeadsFound(payload.run_id);
  }

  return data;
}

export async function bulkInsertLeads(leads) {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .insert(leads)
    .select();

  if (error) throw new Error(error.message);

  return data;
}

export async function getLeads() {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data;
}

export async function deleteLead(id) {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function getLeadsByRunId(runId) {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .select("*")
    .eq("run_id", runId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data;
}