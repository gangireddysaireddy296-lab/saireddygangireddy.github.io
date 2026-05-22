import Link from "next/link";
import { mentors } from "@/lib/dummyData";
import { ArrowRight, Star, Clock, Shield, Zap, TrendingUp, Users, CheckCircle2 } from "lucide-react";

export default function Home() {
  const featuredMentors = mentors.slice(0, 3);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="pt-20 pb-16 text-center lg:pt-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 font-semibold text-sm mb-8 border border-primary-100">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
          </span>
          Now accepting new mentors
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Master your craft with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">expert guidance</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Book a session with experienced mentors. Get personalized advice, mock interviews, and career guidance from industry leaders.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/mentors"
            className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            Find a Mentor <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/register-mentor"
            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 shadow-sm"
          >
            Become a Mentor
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
           <div>
             <div className="text-4xl font-black mb-2">500+</div>
             <div className="text-gray-400 font-medium">Expert Mentors</div>
           </div>
           <div>
             <div className="text-4xl font-black mb-2">10k+</div>
             <div className="text-gray-400 font-medium">Sessions Hosted</div>
           </div>
           <div>
             <div className="text-4xl font-black mb-2">4.9/5</div>
             <div className="text-gray-400 font-medium">Average Rating</div>
           </div>
           <div>
             <div className="text-4xl font-black mb-2">50+</div>
             <div className="text-gray-400 font-medium">Countries Reached</div>
           </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Why choose MentorBooking?</h2>
          <p className="text-xl text-gray-500">Everything you need to accelerate your career growth.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Vetted Experts</h3>
            <p className="text-gray-500 leading-relaxed">Every mentor goes through a strict vetting process. Learn only from the best in the industry.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Booking</h3>
            <p className="text-gray-500 leading-relaxed">No back-and-forth emails. See live availability and completely book a session in under 3 minutes.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Actionable Advice</h3>
            <p className="text-gray-500 leading-relaxed">Get specific, tailored feedback that you can implement immediately to see results in your career.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          <p className="text-gray-500 mt-4 text-lg">Three simple steps to accelerate your career</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-sm border border-primary-100">
              1
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Choose mentor</h3>
            <p className="text-gray-500 leading-relaxed">Browse our curated list of industry experts and find the perfect match for your goals.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-sm border border-primary-100">
              2
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Select time</h3>
            <p className="text-gray-500 leading-relaxed">Pick a time slot that works for you from the mentor's live availability calendar.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-sm border border-primary-100">
              3
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Book meeting</h3>
            <p className="text-gray-500 leading-relaxed">Confirm your booking and get ready to level up your skills through a 1-on-1 session.</p>
          </div>
        </div>
      </section>

      {/* Mentor List Preview */}
      <section>
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Top Mentors</h2>
            <p className="text-gray-500 text-lg">Learn from professionals at top tech companies</p>
          </div>
          <Link href="/mentors" className="text-primary-600 font-bold hover:text-primary-700 flex items-center gap-1 hidden sm:flex bg-primary-50 px-4 py-2 rounded-lg transition-colors">
            View all mentors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {featuredMentors.map((mentor) => (
            <div key={mentor.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all flex flex-col h-full group">
              <div className="flex items-start gap-5 mb-6">
                <img
                  src={mentor.photoUrl || "https://cdn-icons-png.flaticon.com/128/456/456212.png"}
                  alt={mentor.name}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-gray-50 shadow-sm group-hover:border-primary-100 transition-colors"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-gray-900 truncate group-hover:text-primary-600 transition-colors">{mentor.name}</h2>
                  <p className="text-sm font-semibold text-primary-600 mb-1">{mentor.role}</p>
                  <p className="text-xs text-gray-500 font-medium truncate">@ {mentor.company}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6 text-sm bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-1.5 font-bold text-gray-700">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  {mentor.rating} <span className="text-gray-400 font-medium">({mentor.reviews})</span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="flex items-center gap-1.5 font-bold text-gray-600">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {mentor.experience}
                </div>
              </div>

              <div className="mb-6 flex-1">
                <div className="flex flex-wrap gap-2">
                  {mentor.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm">
                      {skill}
                    </span>
                  ))}
                  {mentor.skills.length > 3 && (
                    <span className="bg-primary-50 text-primary-700 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm">
                      +{mentor.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <div className="text-gray-400 text-[11px] font-bold uppercase tracking-wider mb-0.5">Session Price</div>
                  <div className="font-black text-gray-900 text-2xl">
                    ${mentor.price}<span className="text-sm font-semibold text-gray-500">/hr</span>
                  </div>
                </div>
                <Link
                  href={`/mentors/${mentor.id}`}
                  className="bg-gray-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-black transition-colors shadow-md shadow-gray-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Book Session
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link href="/mentors" className="text-primary-600 font-bold hover:text-primary-700 inline-flex items-center gap-1 bg-primary-50 px-6 py-3 rounded-xl transition-colors">
            View all mentors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-xl shadow-primary-500/20">
         <div className="relative z-10 max-w-2xl mx-auto">
           <h2 className="text-4xl font-extrabold mb-6">Ready to level up your career?</h2>
           <p className="text-primary-100 text-xl mb-10 leading-relaxed">Join thousands of professionals who have advanced their careers through personalized mentorship.</p>
           <Link
             href="/mentors"
             className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg hover:-translate-y-0.5"
           >
             Find Your Mentor Today
           </Link>
         </div>
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute w-full h-full">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor"></path>
            </svg>
         </div>
      </section>
    </div>
  );
}
