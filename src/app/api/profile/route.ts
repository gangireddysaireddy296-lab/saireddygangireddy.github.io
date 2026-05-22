import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Mentor from "@/models/Mentor";
import { getTokenFromRequest } from "@/lib/auth";

// GET /api/profile — Get full profile
export async function GET(req: NextRequest) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findById(payload.userId).select("-password").lean();
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let mentorProfile = null;
    if (user.role === "mentor") {
      mentorProfile = await Mentor.findOne({ userId: user._id }).lean();
    }

    return NextResponse.json({ user, mentorProfile });
  } catch (err: unknown) {
    console.error("Get profile error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PUT /api/profile — Update mentor profile
export async function PUT(req: NextRequest) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload || payload.role !== "mentor") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    const { about, skills, price, photoUrl, availableSlots } = body;

    const updateObj: Record<string, unknown> = {};
    if (about !== undefined) updateObj.about = about;
    if (skills !== undefined) {
      updateObj.skills = typeof skills === "string"
        ? skills.split(",").map((s: string) => s.trim()).filter(Boolean)
        : skills;
    }
    if (price !== undefined) updateObj.price = Number(price);
    if (photoUrl !== undefined) updateObj.photoUrl = photoUrl;
    if (availableSlots !== undefined) updateObj.availableSlots = availableSlots;

    const mentor = await Mentor.findOneAndUpdate(
      { userId: payload.userId },
      { $set: updateObj },
      { new: true }
    );

    if (!mentor) {
      return NextResponse.json({ error: "Mentor profile not found" }, { status: 404 });
    }

    return NextResponse.json(mentor);
  } catch (err: unknown) {
    console.error("Update profile error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
