import React from 'react';
import { motion } from 'motion/react';
import { Linkedin } from 'lucide-react';

export default function Team() {
  const team = [
    { name: 'Stephen Fox', role: 'Managing Partner', spec: 'Clinical Negligence', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop' },
    { name: 'Martin Coyne', role: 'Partner', spec: 'Corporate Law', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop' },
    { name: 'Sarah Evans', role: 'Head of Family Law', spec: 'Family Law', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' }
  ];

  return (
    <section id="team" className="py-24 lg:py-32 bg-surface-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight text-primary-900">Your case is handled by experts</h2>
            <p className="mt-4 text-lg text-primary-900/60">Unlike factory law firms, at Ralli your case is managed by a partner or senior solicitor, not a trainee. You get direct access to decision-makers.</p>
          </div>
          <a href="#all-team" className="text-accent-500 font-medium hover:text-accent-600 transition-colors whitespace-nowrap">View all partners &rarr;</a>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} key={idx} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 bg-surface-200">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-primary-900 transition-colors"><Linkedin size={20} /></a>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-1">{member.name}</h3>
              <p className="text-primary-900/60 font-medium">{member.role}</p>
              <p className="text-sm text-primary-900/40 mt-2">{member.spec}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
