"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Karen S.", suburb: "Norwood", stars: 5, text: "CoolFlow installed a Daikin split system in our lounge and two bedrooms. Fast install, tidy work and the technician explained everything. Already saving on our power bills." },
  { name: "Tom R.", suburb: "Glenelg", stars: 5, text: "Our old ducted system died on a 42°C day. CoolFlow had a technician here by lunchtime, diagnosed the fault and had it running by 4pm. Absolute legends." },
  { name: "Priya M.", suburb: "Tea Tree Gully", stars: 5, text: "Got quotes from three companies — CoolFlow was the most professional and their quote was fully itemised. Great install, no mess, system works perfectly." },
  { name: "Bill F.", suburb: "Morphett Vale", stars: 5, text: "Annual service was overdue on our evaporative cooler. They cleaned it thoroughly, replaced worn pads and it runs like new. Honest pricing, no upselling." },
  { name: "Sarah L.", suburb: "Mount Barker", stars: 5, text: "Had a gas ducted heating system installed — CoolFlow handled the whole job including the gas connection. Very professional crew, clean and tidy throughout." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#0f1f35]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Testimonials</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Adelaide Clients Say</h2>
          <div className="flex items-center justify-center gap-2 text-cyan-400 font-bold text-lg">
            <span>⭐⭐⭐⭐⭐</span>
            <span className="text-slate-300 font-normal text-base">4.9 / 5 on Google — 250+ reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
              <div className="flex mb-3">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-cyan-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.suburb}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
