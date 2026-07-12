import React from 'react';
import { Send } from 'lucide-react';

export default function ConsultationForm() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-surface-50 border-t border-surface-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-primary-900 mb-6">Shall we discuss your case?</h2>
            <p className="text-lg text-primary-900/60 leading-relaxed mb-10">Request a free preliminary case assessment. We will contact you within 2 hours during working hours to evaluate the prospects of your case in strict confidence.</p>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-primary-900 mb-2">Our Manchester Office</h4>
                <p className="text-primary-900/60">Ralli Courts, West Riverside<br />Manchester, M3 1FT</p>
              </div>
              <div>
                <h4 className="font-semibold text-primary-900 mb-2">Contact directly</h4>
                <a href="tel:+441612072020" className="text-2xl font-bold text-accent-500 hover:text-accent-600 transition-colors">0161 207 2020</a>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 lg:p-12 rounded-3xl border border-surface-200 shadow-xl shadow-primary-900/5">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-900">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-900">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none transition-all" placeholder="+44 ..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-900">Case Type</label>
                <select className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none transition-all appearance-none text-primary-900/80">
                  <option>Select a practice area...</option>
                  <option>Personal Injury</option>
                  <option>Clinical Negligence</option>
                  <option>Corporate Law</option>
                  <option>Family Law</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-900">Briefly describe the situation</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none transition-all resize-none" placeholder="Your information is strictly confidential..." />
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-primary-900 text-white px-8 py-4 rounded-xl text-base font-medium hover:bg-primary-800 transition-all active:scale-[0.98]">
                Submit Request <Send size={18} />
              </button>
              <p className="text-xs text-center text-primary-900/40">By clicking the button, you agree to our Privacy Policy</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
