import React from 'react';

export default function SocialProof() {
  const authorities = [
    { name: 'The Legal 500', desc: 'Leading Firm 2024' },
    { name: 'Chambers and Partners', desc: 'Ranked Lawyers' },
    { name: 'The Law Society', desc: 'Lexcel Accredited' },
    { name: 'SRA', desc: 'Fully Regulated' },
  ];

  return (
    <section className="border-y border-surface-200 bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-sm font-semibold tracking-wider text-primary-900/50 uppercase mb-8">
          Recognised by leading independent UK legal directories
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {authorities.map((auth, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center">
              <span className="text-xl md:text-2xl font-bold font-serif tracking-tight text-primary-900">{auth.name}</span>
              <span className="text-xs font-medium tracking-wide text-primary-900/70 uppercase mt-1">{auth.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
