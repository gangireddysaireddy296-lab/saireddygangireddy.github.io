"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Check, X, Calendar as CalendarIcon, Clock, Users, DollarSign, Image as ImageIcon, Loader2 } from "lucide-react";
import Link from "next/link";

interface BookingData {
  _id: string;
  studentName: string;
  mentorName: string;
  date: string;
  time: string;
  topic: string;
  status: "pending" | "accepted" | "rejected" | "completed";
}

interface MentorProfile {
  _id: string;
  about: string;
  skills: string[];
  price: number;
  photoUrl: string;
  availableSlots: string[];
}

export default function AdminDashboardPage() {
  const { user, token, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [mentorProfile, setMentorProfile] = useState<MentorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Profile edit form state
  const [editAbout, setEditAbout] = useState("");
  const [editSkills, setEditSkills] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editPhoto, setEditPhoto] = useState("");

  // Meeting link state
  const [acceptingBookingId, setAcceptingBookingId] = useState<string | null>(null);
  const [meetLinkInput, setMeetLinkInput] = useState("");

  useEffect(() => {
    if (!token) { setLoading(false); return; }

    Promise.all([
      fetch("/api/bookings", { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
      fetch("/api/profile", { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
    ]).then(([bookingsData, profileData]) => {
      if (Array.isArray(bookingsData)) setBookings(bookingsData);
      if (profileData.mentorProfile) {
        const mp = profileData.mentorProfile;
        setMentorProfile(mp);
        setEditAbout(mp.about || "");
        setEditSkills(mp.skills?.join(", ") || "");
        setEditPrice(String(mp.price || ""));
        setEditPhoto(mp.photoUrl || "");
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [token]);

  if (authLoading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;
  }

  if (!user || user.role !== "mentor") {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Mentor Access Only</h1>
        <p className="text-gray-500 mb-6">This dashboard is only available for mentor accounts.</p>
        <Link href="/login" className="bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">Login as Mentor</Link>
      </div>
    );
  }

  const handleStatusChange = async (bookingId: string, status: string, meetLink?: string) => {
    try {
      const bodyPayload: any = { status };
      if (meetLink) bodyPayload.meetLink = meetLink;

      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(bodyPayload),
      });
      if (res.ok) {
        setBookings(prev => prev.map(b => b._id === bookingId ? { ...b, status: status as BookingData["status"] } : b));
        setAcceptingBookingId(null);
        setMeetLinkInput("");
      }
    } catch {
      alert("Failed to update");
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ about: editAbout, skills: editSkills, price: editPrice, photoUrl: editPhoto }),
      });
      if (res.ok) {
        setSaveMsg("Profile updated successfully!");
      } else {
        setSaveMsg("Failed to update.");
      }
    } catch {
      setSaveMsg("Network error.");
    }
    setSavingProfile(false);
  };

  const pendingBookings = bookings.filter(b => b.status === "pending");
  const completedBookings = bookings.filter(b => b.status === "completed");
  const upcomingBookings = bookings.filter(b => b.status === "accepted");

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-2 sticky top-24">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-4">Menu</h2>
            {[
              { key: "overview", icon: CalendarIcon, label: "Overview" },
              { key: "requests", icon: Users, label: "Requests" },
              { key: "schedule", icon: Clock, label: "Schedule" },
              { key: "profile", icon: ImageIcon, label: "Edit Profile" },
            ].map(item => (
              <button key={item.key} onClick={() => setActiveTab(item.key)}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all flex items-center gap-3 ${
                  activeTab === item.key ? "bg-primary-50 text-primary-600 shadow-sm" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}>
                <item.icon className="w-5 h-5" /> {item.label}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {loading ? (
            <div className="flex justify-center py-24"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>
          ) : (
            <>
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Dashboard Overview</h1>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-primary-200 transition-colors">
                      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors"><CalendarIcon className="w-8 h-8" /></div>
                      <div><div className="text-4xl font-black text-gray-900">{bookings.length}</div><div className="text-sm font-medium text-gray-500">Total Bookings</div></div>
                    </div>
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-amber-200 transition-colors">
                      <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors"><Clock className="w-8 h-8" /></div>
                      <div><div className="text-4xl font-black text-gray-900">{upcomingBookings.length}</div><div className="text-sm font-medium text-gray-500">Upcoming</div></div>
                    </div>
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-green-200 transition-colors">
                      <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors"><Check className="w-8 h-8" /></div>
                      <div><div className="text-4xl font-black text-gray-900">{completedBookings.length}</div><div className="text-sm font-medium text-gray-500">Completed</div></div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Users className="w-5 h-5 text-gray-400" /> Session History</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold uppercase tracking-wider text-xs">
                            <th className="px-6 py-4">Student</th><th className="px-6 py-4">Topic</th><th className="px-6 py-4">Date</th><th className="px-6 py-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {bookings.length === 0 ? (
                            <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-400">No sessions yet</td></tr>
                          ) : bookings.map(b => (
                            <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 font-bold text-gray-900">{b.studentName}</td>
                              <td className="px-6 py-4 text-gray-500">{b.topic}</td>
                              <td className="px-6 py-4 text-gray-500">{b.date}</td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                  b.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                  b.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                  b.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                  b.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                                }`}>{b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "requests" && (
                <div className="space-y-8">
                  <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Booking Requests</h1>
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold uppercase tracking-wider text-xs">
                            <th className="px-6 py-4">Student</th><th className="px-6 py-4">Topic</th><th className="px-6 py-4">Date & Time</th><th className="px-6 py-4 text-center">Status</th><th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {pendingBookings.length === 0 ? (
                            <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-400">No pending requests</td></tr>
                          ) : pendingBookings.map(b => (
                            <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-5 font-bold text-gray-900">{b.studentName}</td>
                              <td className="px-6 py-5 text-gray-500">{b.topic}</td>
                              <td className="px-6 py-5"><div className="font-semibold text-gray-900">{b.date}</div><div className="text-xs text-gray-500">{b.time}</div></td>
                              <td className="px-6 py-5 text-center"><span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">Pending</span></td>
                              <td className="px-6 py-5 text-right">
                                {acceptingBookingId === b._id ? (
                                  <div className="flex flex-col gap-2 items-end">
                                    <input
                                      type="url"
                                      placeholder="https://meet.google.com/..."
                                      className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500 outline-none w-48"
                                      value={meetLinkInput}
                                      onChange={(e) => setMeetLinkInput(e.target.value)}
                                    />
                                    <div className="flex gap-2">
                                      <button onClick={() => setAcceptingBookingId(null)} className="text-gray-500 text-sm hover:text-gray-700">Cancel</button>
                                      <button onClick={() => handleStatusChange(b._id, "accepted", meetLinkInput)} disabled={!meetLinkInput} className="bg-primary-600 text-white px-3 py-1 rounded-lg text-sm font-bold hover:bg-primary-700 disabled:opacity-50">Confirm</button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex gap-2 justify-end">
                                    <button onClick={() => setAcceptingBookingId(b._id)} className="bg-green-50 hover:bg-green-100 text-green-600 p-2 rounded-lg transition-colors border border-green-200" title="Accept"><Check className="w-5 h-5" /></button>
                                    <button onClick={() => handleStatusChange(b._id, "rejected")} className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg transition-colors border border-red-200" title="Reject"><X className="w-5 h-5" /></button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Accepted bookings section */}
                  <h2 className="text-xl font-bold text-gray-900 mt-8">Accepted Sessions</h2>
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold uppercase tracking-wider text-xs">
                            <th className="px-6 py-4">Student</th><th className="px-6 py-4">Topic</th><th className="px-6 py-4">Date & Time</th><th className="px-6 py-4 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {upcomingBookings.length === 0 ? (
                            <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-400">No accepted sessions</td></tr>
                          ) : upcomingBookings.map(b => (
                            <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-5 font-bold text-gray-900">{b.studentName}</td>
                              <td className="px-6 py-5 text-gray-500">{b.topic}</td>
                              <td className="px-6 py-5"><div className="font-semibold text-gray-900">{b.date}</div><div className="text-xs text-gray-500">{b.time}</div></td>
                              <td className="px-6 py-5 text-right">
                                <button onClick={() => handleStatusChange(b._id, "completed")} className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-bold transition-colors border border-blue-200">Mark Completed</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "schedule" && (
                <div className="space-y-8">
                  <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Schedule Management</h1>
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Available Time Slots</h2>
                    <p className="text-gray-500 mb-6 text-sm">Manage your available time slots. Students will see these when booking.</p>
                    <div className="space-y-6">
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => {
                        const daySlots = mentorProfile?.availableSlots?.filter(s => s.startsWith(day)) || [];
                        return (
                          <div key={day} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 rounded-2xl border border-gray-100 bg-gray-50">
                            <div className="w-32 font-bold text-gray-900">{day}</div>
                            <div className="flex flex-wrap gap-2 flex-1">
                              {daySlots.map((slot, i) => (
                                <div key={i} className="bg-white border text-sm font-semibold border-gray-200 px-4 py-2 rounded-xl text-gray-700 shadow-sm">
                                  {slot.replace(day + " ", "")}
                                </div>
                              ))}
                              {daySlots.length === 0 && <span className="text-gray-400 text-sm">No slots set</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "profile" && (
                <div className="space-y-8">
                  <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Edit Profile</h1>
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    {saveMsg && (
                      <div className={`mb-6 px-4 py-3 rounded-xl text-sm font-medium ${saveMsg.includes("success") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                        {saveMsg}
                      </div>
                    )}
                    <form onSubmit={handleSaveProfile} className="space-y-6 max-w-2xl">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Photo URL</label>
                        <input type="text" value={editPhoto} onChange={e => setEditPhoto(e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Bio / About</label>
                        <textarea value={editAbout} onChange={e => setEditAbout(e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 h-32 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Skills (comma separated)</label>
                        <input type="text" value={editSkills} onChange={e => setEditSkills(e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Hourly Price ($)</label>
                        <div className="relative">
                          <DollarSign className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                        </div>
                      </div>
                      <button type="submit" disabled={savingProfile}
                        className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold w-full sm:w-auto hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30 disabled:opacity-50">
                        {savingProfile ? "Saving..." : "Save Changes"}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
