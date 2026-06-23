import { NextResponse } from "next/server";
import { getLeads, createLead } from "@/services/leads.service";

export async function GET() {
  const leads = await getLeads();
  return NextResponse.json({ success: true, data: leads });
}

export async function POST(request) {
  const body = await request.json();

  const lead = await createLead(body);

  return NextResponse.json({ success: true, data: lead });
}