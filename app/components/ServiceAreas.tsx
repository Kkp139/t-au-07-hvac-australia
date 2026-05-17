"use client";
import { motion } from "framer-motion";

const areas = [
  "Adelaide CBD", "North Adelaide", "Glenelg", "Brighton", "Henley Beach", "Semaphore",
  "Norwood", "Burnside", "Mitcham", "Unley", "Glenside", "Campbelltown",
  "Tea Tree Gully", "Golden Grove", "Elizabeth", "Salisbury", "Para Hills", "Modbury",
  "Morphett Vale", "Noarlunga", "Christies Beach", "Victor Harbor", "Mount Barker", "Hahndorf",
];

export default function ServiceAreas() {
  return (
    <section className="py-20 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Service Areas</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Serving Adelaide &amp; Surrounds</h2>
          <p className="text-slate-400 max-w-xl mx-auto">We cover all of Adelaide metro plus many hills, wine region and southern suburbs. Call to confirm your area.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="flex flex-wrap justify-center gap-3 mb-10">
          {areas.map((a) => (
            <span key={a} className="bg-white/5 border border-white/10 hover:border-cyan-500/40 hover:text-cyan-400 text-slate-300 text-sm px-4 py-2 rounded-full transition-colors cursor-default">
              {a}
            </span>
          ))}
        </motion.div>

        <div className="text-center">
          <a href="tel:0812345678" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-bold transition-colors">
            📞 Call (08) 1234 5678
          </a>
        </div>
      </div>
    </section>
  );
}
