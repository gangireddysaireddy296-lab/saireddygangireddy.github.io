import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMentor extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  email: string;
  role: string;
  company: string;
  skills: string[];
  experience: string;
  rating: number;
  reviews: number;
  about: string;
  price: number;
  photoUrl: string;
  availableSlots: string[];
  createdAt: Date;
}

const MentorSchema = new Schema<IMentor>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    role: { type: String, default: "" },
    company: { type: String, default: "" },
    skills: { type: [String], default: [] },
    experience: { type: String, default: "" },
    rating: { type: Number, default: 5.0 },
    reviews: { type: Number, default: 0 },
    about: { type: String, default: "" },
    price: { type: Number, default: 0 },
    photoUrl: { type: String, default: "" },
    availableSlots: { type: [String], default: [] },
  },
  { timestamps: true }
);

const Mentor: Model<IMentor> =
  mongoose.models.Mentor || mongoose.model<IMentor>("Mentor", MentorSchema);

export default Mentor;
