import { NextResponse } from "next/server";
import { updateRun } from "@/services/runs.service";

export async function POST(request, { params }) {
  try {
    const { id } = await params;

    const run = await updateRun(id, {
      status: "completed",
      progress: 100,
      completed_at: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      data: run,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}