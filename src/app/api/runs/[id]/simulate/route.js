import { NextResponse } from "next/server";
import {
  incrementProfilesScanned,
  updateRunStatus,
} from "@/services/runs.service";

export async function POST(request, { params }) {
  try {
    const { id } = await params;

    await updateRunStatus(id, "running");

    const updatedRun = await incrementProfilesScanned(id);

    return NextResponse.json({
      success: true,
      data: updatedRun,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}