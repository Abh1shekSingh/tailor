import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Scissors, ArrowDown, ArrowUpRight } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/atelierData';
import MagneticButton from './MagneticButton';

export default function HeroSection({ smoothScrollY, scrollToSection }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.14,
          ease: 'power4.out',
          delay: 0.15,
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          transform: `translate3d(0, ${smoothScrollY * 0.22}px, 0)`,
          backgroundImage: `
            linear-gradient(to right, rgba(197,160,89,0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(197,160,89,0.12) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      <div
        className="absolute -top-32 right-1/4 w-[520px] h-[520px] rounded-full bg-[#8A1C1C]/15 blur-[140px] pointer-events-none"
        style={{
          transform: `translate3d(0, ${smoothScrollY * 0.15}px, 0)`,
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 space-y-8">
          <div className="inline-flex items-center gap-3 border border-[#C5A059]/30 bg-[#141414]/80 px-4 py-1.5">
            <Scissors className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="font-mono-tech text-[11px] tracking-[0.25em] uppercase text-[#C5A059]">
              Est. Heritage Craft • Gurdaspur, Punjab
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[5.5rem] font-normal leading-[0.95] tracking-tight text-[#F4F0E8]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Architecture</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block italic text-[#C5A059] font-normal">
                Cut in Merino
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">&amp; Horsehair.</span>
            </span>
          </h1>

          <p className="max-w-xl text-[#A39E93] text-base sm:text-lg leading-relaxed font-light">
            Inside{' '}
            <span className="text-[#F4F0E8] font-normal">
              The Raymond Shop, Gurdaspur
            </span>
            , a flat two-dimensional roll of worsted wool is drafted, basted,
            and hand-sculpted into a three-dimensional garment engineered for
            your exact posture.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <MagneticButton
              onClick={() => scrollToSection('anatomy')}
              className="group inline-flex items-center gap-3 bg-[#F4F0E8] text-[#0D0D0D] hover:bg-[#C5A059] px-7 py-4 font-mono-tech text-xs tracking-widest uppercase transition-colors duration-300 cursor-pointer"
            >
              <span>Dissect the Craft</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </MagneticButton>

            <button
              onClick={() => scrollToSection('works')}
              className="inline-flex items-center gap-2 text-[#F4F0E8] hover:text-[#C5A059] font-mono-tech text-xs tracking-widest uppercase border-b border-[#F4F0E8]/30 hover:border-[#C5A059] pb-1 transition-colors cursor-pointer"
            >
              <span>View Masterji&apos;s Archive</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 4 Columns: Drafting Plate */}
        <div
          className="lg:col-span-4 relative"
          style={{
            transform: `translate3d(0, ${-smoothScrollY * 0.08}px, 0)`,
          }}
        >
          <div className="border border-[#C5A059]/30 bg-[#121212] p-6 sm:p-8 relative">
            <span className="absolute top-2 left-2 font-mono-tech text-[10px] text-[#C5A059]/60">+</span>
            <span className="absolute top-2 right-2 font-mono-tech text-[10px] text-[#C5A059]/60">+</span>
            <span className="absolute bottom-2 left-2 font-mono-tech text-[10px] text-[#C5A059]/60">+</span>
            <span className="absolute bottom-2 right-2 font-mono-tech text-[10px] text-[#C5A059]/60">+</span>

            <div className="flex justify-between items-center border-b border-[#F4F0E8]/10 pb-4 mb-6">
              <span className="font-mono-tech text-[10px] tracking-widest text-[#C5A059]">
                PATTERN // NO. 1925-GDP
              </span>
              <span className="font-mono-tech text-[10px] text-[#A39E93]">
                {SHOWROOM_INFO.coordinates}
              </span>
            </div>

            <div className="aspect-[4/5] border border-dashed border-[#C5A059]/30 flex items-center justify-center p-4 relative overflow-hidden bg-[#0D0D0D]">
              <svg
                viewBox="0 0 260 320"
                className="w-full h-full stroke-[#C5A059] fill-none"
                strokeWidth="1.2"
              >
                <path
                  d="M 40 40 Q 130 15 220 40"
                  strokeDasharray="4 4"
                  className="opacity-40"
                />
                <line
                  x1="130"
                  y1="20"
                  x2="130"
                  y2="300"
                  strokeDasharray="3 3"
                  className="opacity-40"
                />
                <path d="M 85 45 L 112 35 L 130 88 L 148 35 L 175 45 L 212 72 L 198 275 L 130 288 L 62 275 L 48 72 Z" />
                <path
                  d="M 112 35 L 92 105 L 130 155 L 168 105 L 148 35"
                  stroke="#F4F0E8"
                  strokeWidth="1.4"
                />
                <path
                  d="M 82 95 Q 95 145 88 195"
                  strokeDasharray="2 2"
                  stroke="#8A1C1C"
                  strokeWidth="1.5"
                />
                <path
                  d="M 178 95 Q 165 145 172 195"
                  strokeDasharray="2 2"
                  stroke="#8A1C1C"
                  strokeWidth="1.5"
                />
                <line x1="66" y1="168" x2="92" y2="168" />
                <line x1="194" y1="168" x2="168" y2="168" />
                <circle cx="130" cy="155" r="3" fill="#C5A059" />
                <circle cx="130" cy="195" r="3" fill="#C5A059" />
              </svg>

              <div className="absolute bottom-3 left-3 right-3 flex justify-between font-mono-tech text-[9px] text-[#A39E93] bg-[#141414]/90 px-2.5 py-1.5 border border-[#F4F0E8]/10">
                <span>DROP: -6.5 IN</span>
                <span>CANVAS: FULL HORSEHAIR</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 pt-2 text-center">
              <div>
                <p className="font-editorial text-2xl text-[#F4F0E8]">32</p>
                <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A39E93]">
                  Body Points
                </p>
              </div>
              <div className="border-x border-[#F4F0E8]/10">
                <p className="font-editorial text-2xl text-[#C5A059]">65+</p>
                <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A39E93]">
                  Hours / Suit
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#F4F0E8]">0%</p>
                <p className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A39E93]">
                  Fused Glue
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}