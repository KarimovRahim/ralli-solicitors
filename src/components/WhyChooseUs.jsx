import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const reasons = [
    { title: 'We speak plain English', desc: 'We translate complex legal jargon into clear, actionable steps. You will always understand exactly what is happening with your case.' },
    { title: 'No Win, No Fee', desc: 'In personal injury and clinical negligence cases, we take on the financial risk. You only pay if your case is successful.' },
    { title: 'Over 40 years of experience', desc: 'Our partners possess decades of practice in UK courts. We know how judges and opponents think.' },
    { title: 'Cost Transparency', desc: 'No hidden fees. In commercial cases, we agree on a budget upfront and strictly adhere to it.' }
  ];

  return (
    <section id="why-us" className="py-24 lg:py-32 bg-primary-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-500/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">Why do clients trust Ralli Solicitors with their future?</h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">Legal problems cause stress. Our job is to take that stress away and give you back control. We don't just give advice; we take responsibility for the outcome.</p>
            <div className="space-y-6">
              {reasons.map((reason, idx) => (
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.1 }} key={idx} className="flex gap-4">
                  <CheckCircle2 className="text-accent-500 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{reason.title}</h4>
                    <p className="text-white/60 leading-relaxed">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative lg:h-[600px] rounded-3xl overflow-hidden bg-primary-800 border border-white/10 p-8 flex flex-col justify-end">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/50 to-transparent" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-semibold tracking-wide uppercase">Manchester, UK</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">"They saved my business when there seemed to be no way out."</h3>
              <p className="text-white/60 mb-6">— CEO of a major tech company, Ralli client</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
