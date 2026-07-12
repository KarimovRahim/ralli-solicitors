import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center">
        <div className="absolute -top-[20%] w-[800px] h-[600px] bg-accent-500/10 rounded-full blur-[120px] mix-blend-multiply opacity-50" />
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-primary-800/5 rounded-full blur-[100px] mix-blend-multiply opacity-70" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-100 border border-surface-200 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-green-500 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-primary-900/80 uppercase">Accepting new cases in Manchester</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }} className="text-5xl lg:text-7xl font-bold tracking-tight text-primary-900 leading-[1.05]">
            Protecting your interests when the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-900 to-primary-900/60">stakes are too high.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }} className="mt-8 text-lg lg:text-xl text-primary-900/70 max-w-2xl leading-relaxed">
            Manchester's premier law firm. For over 40 years, we have been resolving the most complex corporate and personal legal challenges with an impeccable reputation and total dedication to your case.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }} className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="group flex items-center justify-center gap-2 bg-primary-900 text-white px-8 py-4 rounded-2xl text-base font-medium hover:bg-primary-800 transition-all active:scale-95 shadow-xl shadow-primary-900/10">
              Evaluate your case <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="tel:+441612072020" className="flex items-center justify-center gap-2 bg-white text-primary-900 px-8 py-4 rounded-2xl text-base font-medium border border-surface-200 hover:bg-surface-50 transition-all active:scale-95">
              Call: 0161 207 2020
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }} className="mt-16 flex items-center gap-8 border-t border-surface-200 pt-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-primary-900/40" size={24} />
              <div className="text-sm">
                <p className="font-semibold text-primary-900">SRA Regulated</p>
                <p className="text-primary-900/60">Absolute reliability</p>
              </div>
            </div>
            <div className="w-px h-8 bg-surface-200 hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="text-yellow-500 fill-yellow-500" size={18} />)}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-primary-900">4.9/5 on Trustpilot</p>
                <p className="text-primary-900/60">Hundreds of satisfied clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
