import React from 'react';

export default function Statistics() {
  const stats = [
    { value: '£50m+', label: 'Compensation recovered for our clients' },
    { value: '40+', label: 'Years of impeccable legal practice' },
    { value: '98%', label: 'Successful pre-trial settlements' },
    { value: '10k+', label: 'Corporate and private cases won' },
  ];

  return (
    <section className="border-b border-surface-200 bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-4xl lg:text-5xl font-bold tracking-tight text-primary-900 mb-2">{stat.value}</span>
              <span className="text-sm font-medium text-primary-900/60 leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
