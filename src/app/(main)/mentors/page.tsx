"use client";

import Link from "next/link";
import { Star, Clock, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface MentorData {
  _id: string;
  name: string;
  role: string;
  company: string;
  skills: string[];
  experience: string;
  rating: number;
  reviews: number;
  price: number;
  photoUrl: string;
}

export default function MentorsPage() {
  const [mentors, setMentors] = useState<MentorData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/mentors")
      .then(res => res.json())
      .then(data => { setMentors(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
  {/* Header Section */}
  <div className="mb-12 text-center md:text-left">
    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
      Our Mentors
    </h1>
    <p className="text-lg md:text-xl text-gray-500 max-w-2xl">
      Find the perfect mentor to help you reach your career goals and level up your skills.
    </p>
  </div>

  {/* Content Section */}
  {mentors.length === 0 ? (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-gray-50/50 rounded-[2rem] p-12 text-center border-2 border-dashed border-gray-200">
      <p className="text-gray-500 text-xl font-medium mb-6">No mentors registered yet. Be the first!</p>
      <Link href="/register-mentor" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary-600 rounded-2xl hover:bg-primary-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
        Register as a Mentor
      </Link>
    </div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
      {mentors.map((mentor) => (
        <div key={mentor._id} className="group flex flex-col min-h-[420px] bg-white rounded-[2rem] p-6 md:p-8 border border-gray-200 shadow-sm hover:shadow-2xl hover:border-primary-300 transition-all duration-300 relative overflow-hidden">
          
          {/* Profile Header */}
          <div className="flex items-start gap-5 mb-6">
            <div className="relative shrink-0">
              <img
                src={mentor.photoUrl || "https://cdn-icons-png.flaticon.com/128/456/456212.png"}
                alt={mentor.name}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-gray-50 shadow-md group-hover:border-primary-100 transition-colors"
              />
              {/* Optional: Online status dot */}
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 pt-1 min-w-0">
              <h2 className="text-xl md:text-2xl font-black text-gray-900 truncate group-hover:text-primary-600 transition-colors">
                {mentor.name}
              </h2>
              <p className="text-sm font-bold text-primary-600 mt-1">{mentor.role}</p>
              <p className="text-sm text-gray-500 font-medium truncate mt-1">@ {mentor.company}</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center justify-between mb-6 bg-gray-50 px-5 py-3.5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 font-bold text-gray-800">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              {mentor.rating} <span className="text-gray-400 font-medium text-xs">({mentor.reviews})</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
            <div className="flex items-center gap-2 font-bold text-gray-700 text-sm">
              <Clock className="w-4 h-4 text-gray-400" />
              {mentor.experience}
            </div>
          </div>

          {/* Skills Wrap */}
          <div className="flex-1 mb-8">
            <div className="flex flex-wrap gap-2">
              {mentor.skills.slice(0, 3).map((skill) => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-3.5 py-1.5 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
                  {skill}
                </span>
              ))}
              {mentor.skills.length > 3 && (
                <span className="bg-primary-50 text-primary-700 px-3.5 py-1.5 rounded-xl text-xs font-bold">
                  +{mentor.skills.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Footer / CTA */}
          <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-100">
            <div>
              <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Session</div>
              <div className="font-black text-gray-900 text-2xl md:text-3xl">
                ${mentor.price}<span className="text-sm font-bold text-gray-400">/hr</span>
              </div>
            </div>
            <Link
              href={`/mentors/${mentor._id}`}
              className="bg-gray-900 text-white px-6 py-3.5 rounded-2xl text-sm font-bold hover:bg-primary-600 transition-all shadow-md hover:shadow-xl hover:-translate-y-1 whitespace-nowrap"
            >
              Book Mentor
            </Link>
          </div>
        </div>
      ))}
    </div>
  )}
</div>
  );
}
