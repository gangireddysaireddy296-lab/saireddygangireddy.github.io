import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Mentor from "@/models/Mentor";

// GET /api/mentors/[id] — Get single mentor
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const mentor = await Mentor.findById(id).lean();
    if (!mentor) {
      return NextResponse.json({ error: "Mentor not found" }, { status: 404 });
    }
    return NextResponse.json(mentor);
  } catch (err: unknown) {
    console.error("Get mentor error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
