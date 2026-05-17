export default function Footer() {
  return (
    <footer className="bg-[#060f1a] border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="text-xl font-bold text-white mb-3">Cool<span className="text-cyan-400">Flow</span> HVAC</div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Adelaide&apos;s trusted HVAC specialists — air conditioning install, service and repair, gas heating and evaporative cooling. ARCtick certified, fully insured, 20+ years experience.
            </p>
            <a href="tel:0812345678" className="inline-block bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors">
              📞 (08) 1234 5678
            </a>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Split System Install", "Ducted AC Install", "Evaporative Cooling", "Gas Heating", "AC Service & Maintenance", "AC Repairs", "Commercial HVAC", "HVAC Inspections"].map((s) => (
                <li key={s}><a href="#services" className="hover:text-cyan-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>📞 <a href="tel:0812345678" className="hover:text-cyan-400">(08) 1234 5678</a></li>
              <li>📧 <a href="mailto:info@coolflowsa.com.au" className="hover:text-cyan-400">info@coolflowsa.com.au</a></li>
              <li>📍 Serving Adelaide Metro &amp; Surrounds</li>
              <li>🕐 Mon–Sat: 7am–5pm | Emergency 24/7</li>
            </ul>
            <div className="mt-4 space-y-1 text-xs text-slate-500">
              <p>✓ ARCtick Certified</p>
              <p>✓ Same-Day Emergency Service</p>
              <p>✓ 5-Year Install Warranty</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} CoolFlow HVAC. All rights reserved.</p>
          <p>Adelaide, South Australia</p>
        </div>
      </div>
    </footer>
  );
}
