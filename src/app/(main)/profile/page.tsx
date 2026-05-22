"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Video, XCircle, Loader2 } from "lucide-react";
import Link from "next/link";

interface BookingData {
  _id: string;
  mentorId: string;
  mentorName: string;
  date: string;
  time: string;
  topic: string;
  status: "pending" | "accepted" | "rejected" | "completed";
  meetLink?: string;
}

export default function UserProfilePage() {
  const { user, token, isLoading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/bookings", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setBookings(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [token]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (!user || !token) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Please Login</h1>
        <p className="text-gray-500 mb-6">You need to be logged in to view your profile.</p>
        <Link href="/login" className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">Go to Login</Link>
      </div>
    );
  }

  const handleCancel = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch {
      alert("Failed to cancel booking");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="flex items-center gap-6 mb-12 border-b border-gray-200 pb-8">
        <div className="w-24 h-24 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-3xl shadow-sm border-4 border-white">
          <User className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">{user.name}</h1>
          <p className="text-gray-500 font-medium text-lg capitalize">{user.role}</p>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2 border-l-4 border-primary-500 pl-3">
          My Bookings
        </h2>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 text-primary-600 animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-gray-50 border border-dashed border-gray-300 rounded-2xl p-12 text-center text-gray-500">
            <User className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-lg">You have no sessions yet.</p>
            <Link href="/mentors" className="mt-4 inline-block text-primary-600 font-bold hover:underline">Find a Mentor</Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold uppercase tracking-wider text-xs">
                    <th className="px-6 py-4">Mentor</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-5">
                        <div>
                          <div className="font-bold text-gray-900">{booking.mentorName}</div>
                          <div className="text-xs text-gray-500">{booking.topic}</div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-gray-600 font-medium">{booking.date}</td>
                      <td className="px-6 py-5 text-gray-600 font-medium">{booking.time}</td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          booking.status === 'accepted' ? 'bg-green-100 text-green-700' :
                          booking.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          booking.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {booking.status === 'accepted' && (
                            booking.meetLink ? (
                              <a href={booking.meetLink} target="_blank" rel="noopener noreferrer" className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors flex items-center gap-2 shadow-sm">
                                <Video className="w-4 h-4" /> Join
                              </a>
                            ) : (
                              <button disabled className="bg-gray-300 text-gray-500 cursor-not-allowed px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-sm" title="No link provided yet">
                                <Video className="w-4 h-4" /> Join
                              </button>
                            )
                          )}
                          {(booking.status === 'accepted' || booking.status === 'pending') && (
                            <button onClick={() => handleCancel(booking._id)}
                              className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                              <XCircle className="w-4 h-4" /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
