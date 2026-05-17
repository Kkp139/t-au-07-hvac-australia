"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "🪪", title: "ARCtick Certified", desc: "All our technicians hold current ARCtick licences for refrigerant handling — as required by Australian law." },
  { icon: "⚡", title: "Same-Day Service", desc: "Cooling or heating breakdown? We offer same-day service calls across Adelaide metro for urgent repairs." },
  { icon: "🏷️", title: "Upfront Fixed Pricing", desc: "We quote the full job before we start — no surprise add-ons, no labour-rate shock at the end of the job." },
  { icon: "🔋", title: "Energy-Efficient Advice", desc: "We recommend the most energy-efficient solutions for your space and climate to reduce running costs long-term." },
  { icon: "🛡️", title: "5-Year Install Warranty", desc: "All new installations include a 5-year workmanship warranty on top of the manufacturer&apos;s product warranty." },
  { icon: "🌡️", title: "All SA Climate Experts", desc: "Adelaide&apos;s extreme summer heat and cool winters — we know exactly which system handles SA conditions best." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-[#0f1f35]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Why CoolFlow</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Adelaide Chooses CoolFlow</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Certified, reliable and honest — the HVAC team Adelaide trusts to get it right the first time.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
              <div className="text-3xl mb-4">{r.icon}</div>
              <h3 className="text-white font-bold mb-2">{r.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
