"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Star, Clock, CalendarIcon, BriefcaseIcon, Award, Loader2 } from "lucide-react";

interface MentorData {
  _id: string;
  name: string;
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
}

export default function MentorProfilePage() {
  const params = useParams();
  const [mentor, setMentor] = useState<MentorData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/mentors/${params.id}`)
      .then(res => res.json())
      .then(data => { setMentor(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (!mentor || !mentor._id) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Mentor not found</h1>
        <Link href="/mentors" className="text-primary-600 font-bold hover:underline">Back to Mentors</Link>
      </div>
    );
  }

  return (
   <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-200 flex flex-col md:flex-row gap-12">
    
    {/* Left Column: Profile Info & Stats */}
    <div className="md:w-1/3 flex flex-col">
      <div className="flex flex-col items-center md:items-start text-center md:text-left mb-8">
        <img
          src={mentor.photoUrl || "https://cdn-icons-png.flaticon.com/128/456/456212.png"}
          alt={mentor.name}
          className="w-40 h-40 rounded-full object-cover border border-gray-200 mb-6"
        />
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-1">
          {mentor.name}
        </h1>
        <p className="text-lg text-primary-600 font-medium mb-2">
          {mentor.role}
        </p>
        <p className="text-gray-500 flex items-center gap-2 justify-center md:justify-start">
          <BriefcaseIcon className="w-4 h-4 text-gray-400" /> {mentor.company}
        </p>
      </div>

      {/* Clean list instead of bulky boxes for stats */}
      <div className="border-t border-gray-100 py-6">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
          Mentor Stats
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <Star className="w-5 h-5 text-gray-400" />
              <span>Rating</span>
            </div>
            <div className="font-semibold text-gray-900">
              {mentor.rating} <span className="text-gray-500 font-normal">({mentor.reviews})</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5 text-gray-400" />
              <span>Experience</span>
            </div>
            <div className="font-semibold text-gray-900">{mentor.experience}</div>
          </div>
        </div>
      </div>
    </div>

    {/* Right Column: Details & CTA */}
    <div className="md:w-2/3 flex flex-col">
      
      {/* Clean section headers with subtle bottom borders */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">
          About
        </h2>
        <p className="text-gray-600 leading-relaxed text-base">
          {mentor.about || "No bio added yet."}
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">
          Skills & Expertise
        </h2>
        <div className="flex flex-wrap gap-2">
          {mentor.skills.map((skill) => (
            <span 
              key={skill} 
              className="bg-gray-50 border border-gray-200 text-gray-700 px-3.5 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Professional Booking Footer */}
      <section className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-sm font-medium text-gray-500 mb-1">Session Rate</div>
          <div className="text-3xl font-bold text-gray-900">
            ${mentor.price}<span className="text-lg font-normal text-gray-500"> / hr</span>
          </div>
        </div>
        <Link
          href={`/mentors/${mentor._id}/book`}
          className="bg-[#1a73e8] text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-[#1557b0] transition-colors w-full sm:w-auto text-center flex justify-center items-center gap-2 shadow-sm"
        >
          <CalendarIcon className="w-5 h-5" />
          Book Session
        </Link>
      </section>
      
    </div>
  </div>
</div>
  );
}
