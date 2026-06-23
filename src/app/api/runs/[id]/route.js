import { NextResponse } from "next/server";
import { getRunById } from "@/services/runs.service";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const run = await getRunById(id);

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