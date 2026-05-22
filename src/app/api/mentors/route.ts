import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Mentor from "@/models/Mentor";

// GET /api/mentors — Get all mentors
export async function GET() {
  try {
    await dbConnect();
    const mentors = await Mentor.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(mentors);
  } catch (err: unknown) {
    console.error("Get mentors error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
