"use client";

import { useState } from "react";
import { User, Briefcase, GraduationCap, DollarSign, Mail, Lock, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterMentorPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    skills: "",
    price: "",
    experience: "",
    company: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setIsSubmitting(false);
        return;
      }

      login(data.token, data.user);
      setIsSuccess(true);
    } catch {
      setError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Welcome Aboard!</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Your mentor profile has been created, {formData.name}! Head to your dashboard to manage everything.
          </p>
          <button
            onClick={() => router.push("/admin")}
            className="w-full bg-primary-600 text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Become a Mentor</h1>
            <p className="text-gray-500 text-sm mt-1">Share your expertise and get paid.</p>
          </div>
          <div className="flex gap-2 items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 1 ? 'bg-primary-600 text-white shadow-md' : 'bg-primary-100 text-primary-600'}`}>1</div>
            <div className={`w-12 h-1 rounded-full ${step === 2 ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === 2 ? 'bg-primary-600 text-white shadow-md' : 'bg-gray-200 text-gray-500'}`}>2</div>
          </div>
        </div>

        {error && (
          <div className="mx-8 mt-6 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Current Company</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Briefcase className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" name="company" required value={formData.company} onChange={handleChange}
                      className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="e.g. Google" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Years of Experience</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <GraduationCap className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" name="experience" required value={formData.experience} onChange={handleChange}
                      className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 8 years" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Top Skills (comma separated)</label>
                <textarea name="skills" required value={formData.skills} onChange={handleChange} rows={2}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="React, Distributed Systems, Management..." />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Hourly Price ($)</label>
                <div className="relative w-full md:w-1/2">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="number" name="price" required value={formData.price} onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="50" />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button type="button" onClick={handleNext}
                  disabled={!formData.name || !formData.company || !formData.experience || !formData.skills || !formData.price}
                  className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30">
                  Continue to Credentials <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-primary-800 font-medium">Almost there! We just need an email and password to secure your account.</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="you@company.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="password" name="password" required value={formData.password} onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="••••••••" />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex gap-4">
                <button type="button" onClick={() => setStep(1)}
                  className="w-1/3 bg-gray-100 text-gray-700 rounded-xl py-4 font-bold text-lg hover:bg-gray-200 transition-colors">
                  Back
                </button>
                <button type="submit" disabled={!formData.email || !formData.password || isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30">
                  {isSubmitting ? "Creating Account..." : "Complete Registration"}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50 text-center">
          <p className="text-sm font-medium text-gray-600">
            Already a mentor? <Link href="/login" className="text-primary-600 hover:text-primary-700 font-bold hover:underline">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
