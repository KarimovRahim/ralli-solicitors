import React from 'react';
import { Building2, HeartPulse, Scale, UserMinus, Briefcase, Car } from 'lucide-react';
import { motion } from 'motion/react';

const practices = [
  { id: 1, title: 'Clinical Negligence', description: 'Helping you restore justice and secure maximum compensation in cases of medical errors.', icon: <HeartPulse size={24} />, color: 'bg-rose-50 text-rose-600' },
  { id: 2, title: 'Personal Injury', description: 'Protecting your rights following road traffic accidents, workplace injuries, and public liability incidents.', icon: <Car size={24} />, color: 'bg-blue-50 text-blue-600' },
  { id: 3, title: 'Corporate Law', description: 'Comprehensive legal support for businesses: from mergers and acquisitions to intellectual property protection.', icon: <Building2 size={24} />, color: 'bg-indigo-50 text-indigo-600' },
  { id: 4, title: 'Employment Law', description: 'Protecting the interests of both employers and employees in complex workplace conflicts.', icon: <Briefcase size={24} />, color: 'bg-amber-50 text-amber-600' },
  { id: 5, title: 'Family Law', description: 'Sensitive handling of divorce, asset division, and child custody matters.', icon: <UserMinus size={24} />, color: 'bg-purple-50 text-purple-600' },
  { id: 6, title: 'Dispute Resolution', description: 'Expert representation in court and alternative resolution of commercial conflicts.', icon: <Scale size={24} />, color: 'bg-emerald-50 text-emerald-600' },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 lg:py-32 bg-surface-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary-900">Our Practice Areas</h2>
          <p className="mt-4 text-lg text-primary-900/60">We don't take just any case. We focus exclusively on areas of law where our expertise delivers outstanding results for our clients.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practices.map((practice, index) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5, delay: index * 0.1 }} key={practice.id} className="group p-8 rounded-3xl bg-white border border-surface-200 hover:border-primary-900/10 hover:shadow-xl hover:shadow-primary-900/5 transition-all cursor-pointer">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${practice.color} group-hover:scale-110 transition-transform`}>{practice.icon}</div>
              <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-500 transition-colors">{practice.title}</h3>
              <p className="text-primary-900/60 leading-relaxed">{practice.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
