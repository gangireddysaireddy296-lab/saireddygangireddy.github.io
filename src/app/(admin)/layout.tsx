"use client";

import Link from "next/link";
import { LogOut, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { logout, user } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 w-full">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2 text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to Site
              </Link>
              <div className="hidden sm:block h-6 w-px bg-gray-300"></div>
              <div className="hidden sm:flex text-xl font-bold text-gray-900 items-center gap-2">
                <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold text-sm">M</div>
                Mentor Dashboard
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm font-medium">
              <span className="text-gray-600 hidden sm:inline">Logged in as <span className="text-gray-900 font-bold">{user?.name}</span></span>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 flex items-center gap-2 transition-colors border border-transparent hover:border-red-100"
                title="Logout"
              >
                <span className="hidden sm:inline">Logout</span>
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        {children}
      </main>
    </div>
  );
}
