"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { CalendarIcon, Clock, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface MentorData {
  _id: string;
  name: string;
  role: string;
  photoUrl: string;
  price: number;
  availableSlots: string[];
}

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const { user, token } = useAuth();

  const [mentor, setMentor] = useState<MentorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [topic, setTopic] = useState("");
  const [isBooked, setIsBooked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/mentors/${params.id}`)
      .then(res => res.json())
      .then(data => { setMentor(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (!user || !token) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Please Login First</h1>
        <p className="text-gray-500 mb-6">You need to be logged in to book a session.</p>
        <Link href="/login" className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
          Go to Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (!mentor) return null;

  const defaultSlots = mentor.availableSlots.length > 0
    ? mentor.availableSlots
    : ["Monday 10:00 AM", "Monday 2:00 PM", "Wednesday 6:00 PM", "Friday 9:00 AM"];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !topic) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mentorId: mentor._id,
          mentorName: mentor.name,
          date: selectedDate,
          time: selectedTime,
          topic,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Booking failed");
        setSubmitting(false);
        return;
      }

      setIsBooked(true);
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  if (isBooked) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
            Your session with <span className="font-bold text-gray-900">{mentor.name}</span> is set for{" "}
            <span className="font-bold text-gray-900">{selectedDate} at {selectedTime}</span>.
          </p>
          <div className="flex gap-4">
            <Link href="/profile" className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors shadow-md">
              View My Bookings
            </Link>
            <Link href="/mentors" className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors">
              Back to Mentors
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Book a Session</h1>
        <p className="text-gray-500 text-lg">Schedule your 1-on-1 time with {mentor.name}</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/3 bg-gray-50 p-8 border-b md:border-b-0 md:border-r border-gray-100">
          <div className="flex flex-col items-center text-center">
            <img src={mentor.photoUrl || "https://cdn-icons-png.flaticon.com/128/456/456212.png"} alt={mentor.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white mb-4 shadow-sm" />
            <h2 className="text-xl font-bold text-gray-900 mb-1">{mentor.name}</h2>
            <p className="text-sm font-medium text-primary-600 mb-4">{mentor.role}</p>
          </div>
          <div className="space-y-4 pt-6 mt-6 border-t border-gray-200">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Duration</span>
              <span className="font-semibold text-gray-900">60 Min</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Price</span>
              <span className="font-semibold text-gray-900">${mentor.price}</span>
            </div>
          </div>
        </div>

        <div className="md:w-2/3 p-8">
          {error && (
            <div className="mb-4 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
              {error}
            </div>
          )}
          <form onSubmit={handleBooking} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-primary-500" /> Select Date
              </label>
              <input type="date" required value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-500" /> Available Time Slots
              </label>
              <div className="grid grid-cols-2 gap-3">
                {defaultSlots.map((slot) => (
                  <button key={slot} type="button" onClick={() => setSelectedTime(slot)}
                    className={`block w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      selectedTime === slot ? "border-primary-500 bg-primary-50 text-primary-700 shadow-sm" : "border-gray-200 text-gray-700 hover:border-primary-300 hover:bg-gray-50"
                    }`}>
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary-500" /> Topic of Discussion
              </label>
              <textarea required value={topic} onChange={(e) => setTopic(e.target.value)}
                placeholder="What do you want to achieve in this session?"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <button type="submit" disabled={!selectedDate || !selectedTime || !topic || submitting}
                className="w-full bg-primary-600 text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30">
                {submitting ? "Booking..." : "Confirm Booking"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
