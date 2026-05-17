"use client";
import { useState } from "react";

const faqs = [
  { q: "Do you need a licence to install air conditioning in South Australia?", a: "Yes. In South Australia, all refrigerant handling requires an ARCtick licence issued by the Australian Refrigeration Council. Our technicians are fully certified — we can provide licence numbers on request." },
  { q: "What size air conditioner do I need?", a: "Sizing depends on room dimensions, insulation, ceiling height, window placement and climate zone. We always do a proper load calculation on-site to recommend the correct kW capacity — oversizing and undersizing both waste money." },
  { q: "How long does a split system installation take?", a: "Most residential single-split system installations take 2–4 hours. A multi-head split with multiple indoor units may take a full day. We advise the expected duration in your written quote." },
  { q: "What brands do you install?", a: "We install Daikin, Mitsubishi Electric, Fujitsu, Panasonic, Samsung and LG. We can also source other brands on request and service virtually all makes and models." },
  { q: "Do you offer emergency repairs?", a: "Yes. We offer same-day emergency callouts across Adelaide metro for urgent breakdown situations. Call (08) 1234 5678 and mention it's an emergency." },
  { q: "What is an evaporative cooler and is it right for Adelaide?", a: "Evaporative cooling is very effective in Adelaide's dry climate — it uses water evaporation to cool air and is far cheaper to run than refrigerated AC. However it's less effective on humid days. We can advise on the best fit for your situation." },
  { q: "Can you service a system from a different company?", a: "Absolutely. We service and repair all brands, regardless of who installed the system. Annual servicing is recommended to maintain efficiency and manufacturer warranty validity." },
  { q: "What does your 5-year install warranty cover?", a: "Our 5-year workmanship warranty covers the installation itself — pipework, electrical connections, brackets and commissioning. Manufacturer product warranties (typically 5–7 years) cover the unit and its parts separately." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#0f1f35]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block bg-cyan-500/15 border border-cyan-500/30 rounded-full px-4 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">FAQ</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/5 transition-colors">
                <span className="text-white font-semibold text-sm pr-4">{f.q}</span>
                <span className={`text-cyan-400 text-xl transition-transform flex-shrink-0 ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-slate-400 text-sm leading-relaxed">{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
