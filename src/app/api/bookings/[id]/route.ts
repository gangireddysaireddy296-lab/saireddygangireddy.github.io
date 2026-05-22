import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";
import { getTokenFromRequest } from "@/lib/auth";

// PATCH /api/bookings/[id] — Accept / Reject / Complete a booking (mentor only)
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload || payload.role !== "mentor") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    const { status, meetLink } = await req.json();

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const updateData: any = { status };
    if (status === "accepted" && meetLink) {
      updateData.meetLink = meetLink;
    }

    const booking = await Booking.findByIdAndUpdate(id, updateData, { new: true });
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (err: unknown) {
    console.error("Update booking error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// DELETE /api/bookings/[id] — Cancel a booking
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }  
) {
  try {
    const payload = getTokenFromRequest(req);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Booking cancelled" });
  } catch (err: unknown) {
    console.error("Delete booking error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
