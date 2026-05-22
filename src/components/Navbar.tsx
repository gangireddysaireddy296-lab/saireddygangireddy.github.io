"use client";

import Link from "next/link";
import { UserCircle, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-primary-600 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-lg flex items-center justify-center font-bold">M</div>
                MentorBooking
              </Link>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <Link
                href="/mentors"
                className="border-transparent text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 hover:border-gray-300 text-sm font-medium transition-colors"
              >
                Find Mentor
              </Link>
              {user?.role === "mentor" && (
                <Link
                  href="/admin"
                  className="border-transparent text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 hover:border-gray-300 text-sm font-medium transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 mr-1" />
                  Dashboard
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="w-24 h-9 bg-gray-100 rounded-md animate-pulse" />
            ) : user ? (
              <>
                <Link
                  href="/profile"
                  className="hidden sm:flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                >
                  <UserCircle className="w-5 h-5" />
                  {user.name}
                </Link>
                <Link
                  href="/profile"
                  className="sm:hidden text-gray-500 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <UserCircle className="w-6 h-6" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-primary-600 bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
