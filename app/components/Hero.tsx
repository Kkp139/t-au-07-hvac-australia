"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f1f35]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1f35] via-[#0a1628] to-[#060f1a]" />
      <div className="absolute top-20 right-16 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-blue-500/8 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
            <div className="inline-flex items-center gap-2 bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-300 text-xs font-semibold tracking-wider uppercase">ARCtick Certified · Adelaide &amp; SA</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Stay Cool &amp; Warm
              <span className="block text-cyan-400">Year Round</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              CoolFlow HVAC — Adelaide&apos;s trusted air conditioning and heating specialists. Split systems, ducted AC, evaporative cooling and gas heating. Supply, install, service and repair. ARCtick certified.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white px-7 py-4 rounded-xl font-bold text-base transition-all shadow-lg">
                Get Free Quote
              </a>
              <a href="tel:0812345678" className="flex items-center justify-center gap-2 border border-slate-400 text-slate-200 hover:bg-white hover:text-[#0f1f35] px-7 py-4 rounded-xl font-bold text-base transition-all">
                📞 (08) 1234 5678
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> ARCtick Certified</span>
              <span className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> Same-Day Service Available</span>
              <span className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> All Brands Serviced</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-5 mb-6">
                {[
                  { v: "20+", l: "Years Experience" },
                  { v: "3000+", l: "Units Installed" },
                  { v: "5★", l: "Google Rating" },
                  { v: "24/7", l: "Emergency Service" },
                ].map((s, i) => (
                  <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, ease: "easeOut" as const }}
                    className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">{s.v}</div>
                    <div className="text-slate-400 text-xs">{s.l}</div>
                  </motion.div>
                ))}
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5">
                <p className="text-cyan-300 font-semibold text-sm mb-2">❄️ Free Supply &amp; Install Quote</p>
                <p className="text-slate-300 text-sm mb-3">Get a free quote for a new split system or ducted unit — supplied, installed and commissioned by our certified team.</p>
                <a href="#contact" className="w-full block text-center bg-cyan-500 hover:bg-cyan-400 text-white py-3 rounded-xl font-bold text-sm transition-colors">
                  Book Free Quote
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
