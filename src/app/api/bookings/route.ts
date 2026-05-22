import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";
import { getTokenFromRequest } from "@/lib/auth";

// POST /api/bookings — Create a new booking
export async function POST(req: NextRequest) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { mentorId, mentorName, date, time, topic } = await req.json();

    if (!mentorId || !date || !time || !topic) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const booking = await Booking.create({
      mentorId,
      studentId: payload.userId,
      studentName: payload.name,
      mentorName: mentorName || "",
      date,
      time,
      topic,
      status: "pending",
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (err: unknown) {
    console.error("Create booking error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// GET /api/bookings — Get bookings for logged-in user (student or mentor)
export async function GET(req: NextRequest) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    let bookings;
    if (payload.role === "mentor") {
      // For mentors, find bookings by looking up the Mentor doc via userId
      const Mentor = (await import("@/models/Mentor")).default;
      const mentor = await Mentor.findOne({ userId: payload.userId });
      if (!mentor) {
        return NextResponse.json([]);
      }
      bookings = await Booking.find({ mentorId: mentor._id }).sort({ createdAt: -1 }).lean();
    } else {
      // For students, find bookings by studentId
      bookings = await Booking.find({ studentId: payload.userId }).sort({ createdAt: -1 }).lean();
    }

    return NextResponse.json(bookings);
  } catch (err: unknown) {
    console.error("Get bookings error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
