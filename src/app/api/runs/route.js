import { NextResponse } from "next/server";
import { createRun, getRuns } from "@/services/runs.service";

export async function GET() {
  const runs = await getRuns();
  return NextResponse.json({ success: true, data: runs });
}

export async function POST(request) {
  const body = await request.json();

  const run = await createRun({
    keyword: body.keyword,
    location: body.location,
    max_profiles: body.max_profiles || 50,
  });

  return NextResponse.json({ success: true, data: run });
}