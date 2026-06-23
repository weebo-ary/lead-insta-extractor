import { NextResponse } from "next/server";
import { getLeadsByRunId } from "@/services/leads.service";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const leads = await getLeadsByRunId(id);

    return NextResponse.json({
      success: true,
      data: leads,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}