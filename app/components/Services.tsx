"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "❄️", title: "Split System Supply & Install", desc: "Leading brands supplied and installed by ARCtick-certified technicians. Bedroom, lounge or whole-home solutions." },
  { icon: "🌬️", title: "Ducted Air Conditioning", desc: "Multi-zone ducted systems for complete home comfort. We design, supply, install and commission." },
  { icon: "💨", title: "Evaporative Cooling", desc: "Energy-efficient evaporative coolers — perfect for Adelaide's dry summers. Roof-mount or window units available." },
  { icon: "🔥", title: "Gas Ducted Heating", desc: "Natural gas and LPG ducted heating systems installed and serviced to AS/NZS standards by licensed gas fitters." },
  { icon: "🔧", title: "AC Service & Maintenance", desc: "Annual service, filter cleaning, refrigerant top-up and full system health checks to keep your unit running efficiently." },
  { icon: "🛠️", title: "AC Repairs", desc: "Fast diagnosis and repair for all makes and models — split systems, ducted, evaporative and gas heating units." },
  { icon: "🏢", title: "Commercial HVAC", desc: "Commercial air conditioning installations and maintenance for offices, retail, hospitality and light industrial premises." },
  { icon: "📋", title: "HVAC Inspections", desc: "Pre-purchase inspections and compliance checks for residential and commercial HVAC systems across South Australia." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">Our Services</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Complete HVAC Solutions</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">From new installations to emergency repairs — CoolFlow handles all your air conditioning, heating and ventilation needs.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all group">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-white font-bold mb-2 group-hover:text-cyan-400 transition-colors">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg">
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
