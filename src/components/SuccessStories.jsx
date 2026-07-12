import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function SuccessStories() {
  const cases = [
    { type: 'Corporate Law', title: 'Asset protection in a £20m merger', desc: 'Successfully conducted due diligence and protected the intellectual property of an IT company during its acquisition by an international consortium.', metric: '£20m+' },
    { type: 'Clinical Negligence', title: 'Compensation for birth injury', desc: 'Secured lifelong provision for a child with cerebral palsy by proving hospital staff negligence during diagnosis.', metric: '£8.5m' }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary-900">Cases and Precedents</h2>
          <p className="mt-4 text-lg text-primary-900/60 max-w-2xl">Our results speak louder than any promises. See how we solve the most complex challenges for our clients.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((c, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} key={idx} className="group flex flex-col justify-between p-8 lg:p-12 rounded-3xl bg-surface-50 border border-surface-200 hover:bg-primary-900 hover:text-white transition-colors duration-500 cursor-pointer">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-accent-500 mb-6 block">{c.type}</span>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-white text-primary-900 transition-colors">{c.title}</h3>
                <p className="text-primary-900/60 group-hover:text-white/70 transition-colors leading-relaxed">{c.desc}</p>
              </div>
              <div className="mt-12 flex items-center justify-between border-t border-surface-200 group-hover:border-white/10 pt-8 transition-colors">
                <span className="text-3xl font-bold font-serif group-hover:text-white text-primary-900 transition-colors">{c.metric}</span>
                <div className="w-10 h-10 rounded-full border border-surface-200 group-hover:border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-primary-900 transition-all"><ArrowRight size={18} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
