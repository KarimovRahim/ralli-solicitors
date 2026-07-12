import React from 'react';
import { Scale, Box } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary-900">
                <Scale size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">Ralli.</span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-sm">Leading Manchester law firm, providing exceptional services for both businesses and individuals for over 40 years.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-6">Services for You</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Personal Injury</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Clinical Negligence</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Family Law</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Probate & Wills</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6">Services for Business</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Corporate Law</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Employment Law</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Commercial Disputes</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Intellectual Property</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4 text-sm text-white/40">
          <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-8">
            <p className="text-center md:text-left">© {new Date().getFullYear()} Ralli Solicitors LLP. All rights reserved.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 lg:gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">SRA Registration</a>
            </div>
          </div>
          <a href="https://www.learn-it-academy.site/" target="_blank" rel="noopener noreferrer" className="relative flex items-center gap-3 px-2 py-2 pr-5 rounded-2xl bg-black/20 backdrop-blur-xl border border-rose-500/20 hover:border-rose-500/60 hover:bg-black/40 hover:shadow-[0_0_30px_-5px_rgba(244,63,94,0.3)] transition-all duration-300 group overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-rose-500/10 to-rose-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/20 to-rose-600/10 flex items-center justify-center border border-rose-500/20 group-hover:border-rose-500/50 group-hover:scale-110 transition-all duration-300 relative z-10">
               <Box className="w-5 h-5 text-rose-500 group-hover:drop-shadow-[0_0_8px_rgba(244,63,94,0.8)] transition-all" />
            </div>
            <div className="flex flex-col text-left relative z-10">
              <span className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-bold mb-0.5">Developed by</span>
              <span className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors drop-shadow-md">Learn IT</span>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
