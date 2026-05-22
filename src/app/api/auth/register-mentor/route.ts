import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Mentor from "@/models/Mentor";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";

// POST /api/auth/register-mentor — Mentor registration
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { name, email, password, skills, price, experience, company } = await req.json();

    if (!name || !email || !password || !skills || !price || !experience || !company) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      role: "mentor",
    });

    const skillsArray = typeof skills === "string"
      ? skills.split(",").map((s: string) => s.trim()).filter(Boolean)
      : skills;

    await Mentor.create({
      userId: user._id,
      name,
      email: email.toLowerCase(),
      role: "Mentor",
      company,
      skills: skillsArray,
      experience,
      price: Number(price),
      photoUrl: `https://cdn-icons-png.flaticon.com/128/456/456212.png`,
      availableSlots: [],
    });

    const token = signToken({
      userId: String(user._id),
      email: user.email,
      role: user.role,
      name: user.name,
    });

    return NextResponse.json(
      { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Register mentor error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
