"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Services", "Why Us", "Brands", "Process", "Testimonials", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f1f35]/95 backdrop-blur shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-white">
          Cool<span className="text-cyan-400">Flow</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-slate-300 hover:text-cyan-400 text-sm font-medium transition-colors">
              {l}
            </a>
          ))}
          <a href="tel:0812345678" className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-bold text-sm transition-colors">
            Call (08) 1234 5678
          </a>
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0f1f35]/98 px-6 pb-6 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-slate-300 hover:text-cyan-400 text-sm font-medium py-1">
              {l}
            </a>
          ))}
          <a href="tel:0812345678" className="bg-cyan-500 text-white px-5 py-3 rounded-lg font-bold text-sm text-center">
            Call (08) 1234 5678
          </a>
        </div>
      )}
    </nav>
  );
}
