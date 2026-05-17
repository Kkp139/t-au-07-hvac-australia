"use client";
import { motion } from "framer-motion";

const brands = [
  { name: "Daikin", tag: "Most Popular", color: "from-blue-800 to-blue-700" },
  { name: "Mitsubishi Electric", tag: "Premium Choice", color: "from-red-900 to-red-800" },
  { name: "Fujitsu", tag: "Great Value", color: "from-slate-800 to-slate-700" },
  { name: "Panasonic", tag: "Whisper-Quiet", color: "from-teal-900 to-teal-800" },
  { name: "Samsung", tag: "Smart Control", color: "from-indigo-900 to-indigo-800" },
  { name: "LG", tag: "Inverter Tech", color: "from-violet-900 to-violet-800" },
];

export default function Brands() {
  return (
    <section id="brands" className="py-20 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Brands We Install</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Top AC Brands, Expert Installation</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">We&apos;re authorised installers for all leading air conditioning brands. We&apos;ll recommend the best unit for your space and budget.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {brands.map((b, i) => (
            <motion.div key={b.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/30 transition-all group">
              <div className={`bg-gradient-to-br ${b.color} h-28 flex items-center justify-center`}>
                <span className="text-white font-bold text-xl">{b.name}</span>
              </div>
              <div className="bg-white/5 px-5 py-4 flex items-center justify-between">
                <span className="text-slate-300 font-semibold text-sm group-hover:text-cyan-400 transition-colors">{b.name}</span>
                <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">{b.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
          <p className="text-slate-300 text-sm mb-3">We also service and repair <span className="text-cyan-400 font-semibold">all other brands</span> — Carrier, Kelvinator, ActronAir, Toshiba, Kaden and more.</p>
          <a href="#contact" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors">
            Ask About Your Brand
          </a>
        </div>
      </div>
    </section>
  );
}
