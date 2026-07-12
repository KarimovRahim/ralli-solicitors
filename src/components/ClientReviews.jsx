import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function ClientReviews() {
  const reviews = [
    { text: "I was desperate after a severe accident. The team at Ralli didn't just win the case; they helped me organize the best medical rehabilitation. True professionals.", author: "David M.", role: "Personal Injury Client" },
    { text: "Brilliant commercial acumen. They don't waste time on empty legal disputes but get straight to the point to protect business interests. They are now our exclusive partners.", author: "Sarah L.", role: "Operations Director" },
    { text: "The divorce process could have been a nightmare, but thanks to the tact and firmness of Ralli's lawyers, everything went as smoothly as possible. I kept my assets and my sanity.", author: "Michael T.", role: "Private Client" }
  ];

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-surface-50 border-y border-surface-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center gap-1 mb-6">
            {[1,2,3,4,5].map(i => <Star key={i} className="text-yellow-500 fill-yellow-500" size={24} />)}
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary-900">Impeccable reputation, confirmed by clients</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} key={idx} className="bg-white p-8 rounded-3xl border border-surface-200 shadow-sm">
              <p className="text-primary-900/80 leading-relaxed mb-8">"{review.text}"</p>
              <div>
                <p className="font-bold text-primary-900">{review.author}</p>
                <p className="text-sm text-primary-900/50">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
