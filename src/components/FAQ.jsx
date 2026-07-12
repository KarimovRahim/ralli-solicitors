import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    { q: 'How does the initial consultation work?', a: 'We listen to your situation, ask clarifying questions, and immediately outline the prospects of your case. If we realise we cannot help you, we will tell you honestly to avoid wasting your time and money.' },
    { q: 'How much do your services cost?', a: 'We maintain absolute transparency. In injury cases, we often work on a "No Win, No Fee" basis. For commercial and family matters, we fix a budget or agree on hourly rates in advance.' },
    { q: 'Will I have to go to court?', a: 'Our goal is to resolve the conflict out of court, saving you money and stress. In 98% of cases, we achieve success at the pre-trial settlement stage. But if court is inevitable, we will defend you fiercely.' },
    { q: 'Who exactly will handle my case?', a: 'Unlike many firms, we do not pass complex cases to junior staff. You will work with a partner or senior solicitor specialising specifically in your issue.' }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary-900 text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-surface-200 rounded-2xl overflow-hidden bg-surface-50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
        <span className="font-semibold text-lg text-primary-900">{faq.q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-primary-900 text-white' : 'bg-surface-200 text-primary-900'}`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-6 text-primary-900/70 leading-relaxed">
            {faq.a}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
