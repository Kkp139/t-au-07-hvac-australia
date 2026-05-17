"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Free Quote & Site Check", desc: "We assess your space, room size and insulation — then recommend the right system size and brand for your needs." },
  { n: "02", title: "Written Quote & Selection", desc: "You receive a full written quote including supply, install and all cabling. Choose your preferred brand and model." },
  { n: "03", title: "Scheduled Installation", desc: "We book a convenient installation date. Most residential split systems are installed in 2–4 hours on the day." },
  { n: "04", title: "Professional Installation", desc: "ARCtick-certified technicians install your unit, handle all refrigerant safely and ensure correct electrical connections." },
  { n: "05", title: "Testing & Commissioning", desc: "We test the unit in both heating and cooling modes, set up the remote and walk you through all the controls." },
  { n: "06", title: "Ongoing Service Support", desc: "Annual service reminders, priority booking for returning clients and fast response for any warranty issues." },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#0f1f35]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Installation Process</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">From first enquiry to enjoying your new system — a clear, hassle-free process every time.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
              <div className="text-3xl font-black text-cyan-500/30 mb-3">{s.n}</div>
              <h3 className="text-white font-bold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
