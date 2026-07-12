import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Scale } from 'lucide-react';
import { cn } from '../utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Team', href: '#team' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent', isScrolled ? 'bg-white/80 backdrop-blur-xl border-surface-200 py-4' : 'bg-transparent py-6')}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary-900 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Scale size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary-900">Ralli<span className="text-primary-900/50">.</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-primary-900/70 hover:text-primary-900 transition-colors">{link.name}</a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+441612072020" className="text-sm font-medium text-primary-900/80 hover:text-primary-900 transition-colors">0161 207 2020</a>
            <a href="#contact" className="group flex items-center gap-2 bg-primary-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary-800 transition-all active:scale-95">
              Free Consultation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <button className="md:hidden text-primary-900 p-2 -mr-2" onClick={() => setMobileMenuOpen(true)}><Menu size={24} /></button>
        </div>
      </header>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-white">
            <div className="p-6 flex items-center justify-between border-b border-surface-200">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary-900 rounded-xl flex items-center justify-center text-white"><Scale size={20} /></div>
                <span className="text-xl font-bold tracking-tight">Ralli.</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 -mr-2 text-primary-900/70 hover:text-primary-900"><X size={24} /></button>
            </div>
            <nav className="p-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-2xl font-medium tracking-tight text-primary-900" onClick={() => setMobileMenuOpen(false)}>{link.name}</a>
              ))}
              <div className="mt-8 pt-8 border-t border-surface-200 flex flex-col gap-4">
                <p className="text-sm text-primary-900/50 uppercase tracking-wider font-semibold">Urgent Contact</p>
                <a href="tel:+441612072020" className="text-2xl font-medium">0161 207 2020</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 bg-primary-900 text-white px-6 py-4 rounded-2xl text-base font-medium mt-4">Book Consultation</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
