import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';

export function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Header */}
      <div className="bg-indigo-600 text-white text-xs py-2.5 hidden md:block">
        <div className="max-w-[1240px] w-full mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> +91 98765 43210</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> admissions@sygmia.com</span>
          </div>
          <div className="font-medium tracking-wide">🔥 Special Offer: Get 20% off on all Full Stack Courses! Use code: <span className="font-bold bg-white/20 px-1.5 py-0.5 rounded ml-1">SYGMIA20</span></div>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full bg-slate-950 border-b border-slate-800">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-tight">SYGMIA</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold leading-tight">Academy</span>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className="text-white hover:text-indigo-400 transition-colors">Home</Link>
            <Link to="/courses" className="text-slate-300 hover:text-indigo-400 transition-colors">Courses</Link>
            <Link to="/internships" className="text-slate-300 hover:text-indigo-400 transition-colors">Internships</Link>
            <Link to="/student" className="text-slate-300 hover:text-indigo-400 transition-colors">Student Portal</Link>
            <Link to="/about" className="text-slate-300 hover:text-indigo-400 transition-colors">About Us</Link>
            <Link to="/contact" className="text-slate-300 hover:text-indigo-400 transition-colors">Contact Us</Link>
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            {isAuthenticated ? (
              <Link to={user?.role === 'ADMIN' ? '/admin' : '/student'} className="flex items-center justify-center h-10 px-4 py-2 rounded-md text-sm font-medium border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 bg-transparent transition-colors">
                My Account
              </Link>
            ) : (
              <>
                <Link to="/login" className="flex items-center justify-center h-10 px-4 py-2 rounded-md text-sm font-medium border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 bg-transparent transition-colors">
                  Login
                </Link>
                <Link to="/apply" className="inline-flex items-center justify-center h-10 px-4 py-2 rounded-md text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
                  Apply Now
                </Link>
              </>
            )}
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white hover:text-indigo-400 p-2 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        <div 
          className={`lg:hidden absolute top-20 left-0 w-full bg-slate-950 border-b border-slate-800 overflow-hidden transition-all duration-300 ease-in-out origin-top ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 h-0'}`}
        >
          <nav className="flex flex-col px-6 py-6 space-y-5">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-medium hover:text-indigo-400">Home</Link>
            <Link to="/courses" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">Courses</Link>
            <Link to="/internships" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">Internships</Link>
            <Link to="/student" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">Student Portal</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">About Us</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">Contact Us</Link>
            <div className="h-px bg-slate-800 my-2"></div>
            {isAuthenticated ? (
              <Link to={user?.role === 'ADMIN' ? '/admin' : '/student'} onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">My Account</Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 font-medium hover:text-indigo-400">Login to Portal</Link>
                <Link to="/apply" onClick={() => setIsMobileMenuOpen(false)} className="text-indigo-400 font-bold uppercase tracking-wider text-sm mt-2">Apply Now &rarr;</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      
      <main className="flex-1 bg-white">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0f1c] text-slate-400 py-16 text-sm border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-tight">SYGMIA</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold leading-tight">Academy</span>
              </div>
            </Link>
            <p className="mb-6 leading-relaxed">Empowering learners with industry-oriented training, real-world projects and career opportunities.</p>
            <div className="flex gap-4">
               {/* Social Icons Placeholder */}
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer text-white">f</div>
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer text-white">in</div>
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer text-white">X</div>
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer text-white">yt</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/courses" className="hover:text-indigo-400 transition-colors">Courses</Link></li>
              <li><Link to="/internships" className="hover:text-indigo-400 transition-colors">Internships</Link></li>
              <li><Link to="/student" className="hover:text-indigo-400 transition-colors">Student Portal</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Popular Courses</h4>
            <ul className="space-y-4">
              <li><Link to="/courses/fs-web" className="hover:text-indigo-400 transition-colors">Web Development</Link></li>
              <li><Link to="/courses/digital-marketing" className="hover:text-indigo-400 transition-colors">Digital Marketing</Link></li>
              <li><Link to="/courses/ai-basics" className="hover:text-indigo-400 transition-colors">AI Basics</Link></li>
              <li><Link to="/internships" className="hover:text-indigo-400 transition-colors">Internship Program</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3"><Phone className="w-4 h-4 mt-1 text-slate-500" /> +91 98765 43210</li>
              <li className="flex gap-3"><Mail className="w-4 h-4 mt-1 text-slate-500" /> hello@sygmia-academy.com</li>
              <li className="flex gap-3"><MapPin className="w-4 h-4 mt-1 text-slate-500" /> Bangalore, Karnataka, India</li>
              <li className="flex gap-3 text-emerald-500 hover:text-emerald-400 transition-colors"><a href="#">Chat on WhatsApp</a></li>
            </ul>
          </div>

        </div>
        <div className="container mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
           © 2026 Sygmia Academy. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
