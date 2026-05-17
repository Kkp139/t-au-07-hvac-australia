"use client";
import { useState } from "react";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#0a1628]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Free Quote</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Request a Free HVAC Quote</h2>
          <p className="text-slate-400">Submit your details and we&apos;ll get back to you within 24 hours to arrange a free on-site assessment.</p>
        </div>

        {submitted ? (
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-10 text-center">
            <div className="text-5xl mb-4">❄️</div>
            <h3 className="text-white font-bold text-xl mb-2">Quote Request Received!</h3>
            <p className="text-slate-300">We&apos;ll call you within 24 hours to book your free site visit and quote.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Full Name *</label>
                <input required type="text" placeholder="Your name" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">Phone *</label>
                <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60" />
              </div>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Email</label>
              <input type="email" placeholder="your@email.com" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Suburb *</label>
              <input required type="text" placeholder="e.g. Norwood" className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Service Required *</label>
              <select required className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60">
                <option value="">Select a service</option>
                <option>New Split System Install</option>
                <option>Ducted AC Install</option>
                <option>Evaporative Cooler Install</option>
                <option>Gas Ducted Heating Install</option>
                <option>AC Service / Maintenance</option>
                <option>AC Repair</option>
                <option>Commercial HVAC</option>
                <option>HVAC Inspection</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Property Type</label>
              <select className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60">
                <option value="">Select type</option>
                <option>House</option>
                <option>Unit / Apartment</option>
                <option>Townhouse</option>
                <option>Office</option>
                <option>Retail / Shop</option>
                <option>Other Commercial</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Additional Details</label>
              <textarea rows={3} placeholder="Brand preference, number of rooms, existing system details..." className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60 resize-none" />
            </div>
            <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-white py-4 rounded-xl font-bold text-base transition-colors shadow-lg">
              Request Free Quote
            </button>
            <p className="text-center text-slate-500 text-xs">Or call us: <a href="tel:0812345678" className="text-cyan-400 hover:underline">(08) 1234 5678</a></p>
          </form>
        )}
      </div>
    </section>
  );
}
