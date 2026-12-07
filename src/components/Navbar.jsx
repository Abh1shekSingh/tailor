import React from 'react';
import { SHOWROOM_INFO } from '../data/atelierData';

export default function Navbar({ scrollToSection }) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-[#F4F0E8]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-[#8A1C1C] rotate-45 inline-block" />
          <div>
            <p className="font-editorial text-xl tracking-wide text-[#F4F0E8] leading-none">
              {SHOWROOM_INFO.brandTitle}
            </p>
            <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C5A059] uppercase mt-1">
              {SHOWROOM_INFO.branchSubtitle}
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-mono-tech text-xs tracking-widest uppercase text-[#A39E93]">
          <button
            onClick={() => scrollToSection('anatomy')}
            className="hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            01. Anatomy
          </button>
          <button
            onClick={() => scrollToSection('works')}
            className="hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            02. Masterji&apos;s Work
          </button>
          <button
            onClick={() => scrollToSection('guild')}
            className="hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            03. The Guild
          </button>
          <button
            onClick={() => scrollToSection('chronicles')}
            className="hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            04. Testimonials
          </button>
        </nav>

        <button
          onClick={() => scrollToSection('showroom')}
          className="border border-[#C5A059]/60 hover:bg-[#C5A059] hover:text-[#0D0D0D] text-[#C5A059] px-4 py-2 font-mono-tech text-[11px] tracking-widest uppercase transition-all duration-300 cursor-pointer"
        >
          Visit Showroom
        </button>
      </div>
    </header>
  );
}