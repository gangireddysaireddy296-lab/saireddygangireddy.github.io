import Link from "next/link";
import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-xl font-bold text-primary-600 flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 text-white rounded-lg flex items-center justify-center font-bold">M</div>
              MentorBooking
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Empowering professionals through 1-on-1 mentorship. Real advice from people who have been there.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-900 mb-4 tracking-wider text-sm uppercase">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/mentors" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Find a Mentor</Link></li>
              <li><Link href="/register-mentor" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Become a Mentor</Link></li>
              <li><Link href="/login" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 tracking-wider text-sm uppercase">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 tracking-wider text-sm uppercase">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} MentorBooking. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-gray-400 text-sm flex items-center gap-1">Made with <span className="text-red-500">♥</span> for developers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
