import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBooking extends Document {
  mentorId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  studentName: string;
  mentorName: string;
  date: string;
  time: string;
  topic: string;
  status: "pending" | "accepted" | "rejected" | "completed";
  meetLink?: string;
  createdAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    mentorId: { type: Schema.Types.ObjectId, ref: "Mentor", required: true },
    studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    studentName: { type: String, required: true },
    mentorName: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    topic: { type: String, required: true },
    meetLink: { type: String },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
