import React, { useRef, useState, useEffect } from 'react';
import { Layers } from 'lucide-react';
import { ANATOMY_STAGES } from '../data/atelierData';

export default function AnatomySection() {
  const anatomySectionRef = useRef(null);
  const [anatomyProgress, setAnatomyProgress] = useState(0);

  useEffect(() => {
    let rafId;

    const trackProgress = () => {
      if (anatomySectionRef.current) {
        const rect = anatomySectionRef.current.getBoundingClientRect();
        const totalTrack = rect.height - window.innerHeight;
        if (totalTrack > 0) {
          const scrolledPastTop = -rect.top;
          const rawProgress = Math.min(
            1,
            Math.max(0, scrolledPastTop / totalTrack)
          );
          setAnatomyProgress(rawProgress);
        }
      }
      rafId = requestAnimationFrame(trackProgress);
    };

    rafId = requestAnimationFrame(trackProgress);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeStageIndex =
    anatomyProgress < 0.34 ? 0 : anatomyProgress < 0.68 ? 1 : 2;
  const activeStage = ANATOMY_STAGES[activeStageIndex];

  const outerShellReveal = Math.min(
    100,
    Math.max(0, ((anatomyProgress - 0.12) / 0.32) * 100)
  );
  const bastedLayerReveal = Math.min(
    100,
    Math.max(0, ((anatomyProgress - 0.48) / 0.32) * 100)
  );

  return (
    <section
      id="anatomy"
      ref={anatomySectionRef}
      className="relative lg:h-[300vh] bg-[#0A0A0A]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center py-20 lg:py-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">
                01 // Scroll-Scrubbed Dissection
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4F0E8]">
                Anatomy of a Bespoke Coat
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#A39E93]">
              SCROLL TO PEEL BACK THE LAYERS (
              {Math.round(anatomyProgress * 100)}%)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/4] max-h-[540px] w-full border border-[#C5A059]/30 bg-[#111111] overflow-hidden flex items-center justify-center p-6">
                {/* Layer 1: Horsehair Canvas */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-[#13110E]">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 8px), repeating-linear-gradient(-45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 8px)',
                    }}
                  />
                  <svg
                    viewBox="0 0 300 340"
                    className="w-72 h-80 relative z-10"
                  >
                    <path
                      d="M 85 55 L 135 45 L 145 175 L 95 255 L 65 230 Z"
                      fill="rgba(197,160,89,0.22)"
                      stroke="#C5A059"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 215 55 L 165 45 L 155 175 L 205 255 L 235 230 Z"
                      fill="rgba(197,160,89,0.22)"
                      stroke="#C5A059"
                      strokeWidth="1.5"
                    />
                    {Array.from({ length: 10 }).map((_, i) => (
                      <line
                        key={i}
                        x1="92"
                        y1={75 + i * 14}
                        x2="132"
                        y2={82 + i * 14}
                        stroke="#F4F0E8"
                        strokeWidth="0.9"
                        strokeDasharray="3 2"
                      />
                    ))}
                    <path
                      d="M 62 72 Q 95 42 132 52"
                      fill="none"
                      stroke="#8A1C1C"
                      strokeWidth="4"
                    />
                    <path
                      d="M 238 72 Q 205 42 168 52"
                      fill="none"
                      stroke="#8A1C1C"
                      strokeWidth="4"
                    />
                  </svg>
                  <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#C5A059] bg-[#0D0D0D] px-3 py-1 border border-[#C5A059]/40 relative z-10">
                    Layer 03: Woven Horsehair &amp; Camel Canvas Core
                  </span>
                </div>

                {/* Layer 2: Basted Kachha Trial State */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-[#191816]"
                  style={{
                    clipPath: `inset(${bastedLayerReveal}% 0 0 0)`,
                  }}
                >
                  <svg
                    viewBox="0 0 300 340"
                    className="w-72 h-80 relative z-10"
                  >
                    <path
                      d="M 75 50 L 130 35 L 150 130 L 170 35 L 225 50 L 245 275 L 150 295 L 55 275 Z"
                      fill="#24221F"
                      stroke="#F4F0E8"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M 72 68 L 118 52 M 76 76 L 116 62"
                      stroke="#F4F0E8"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 228 68 L 182 52 M 224 76 L 184 62"
                      stroke="#F4F0E8"
                      strokeWidth="1.6"
                    />
                    <line
                      x1="150"
                      y1="130"
                      x2="150"
                      y2="292"
                      stroke="#F4F0E8"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                    />
                    <rect
                      x="85"
                      y="185"
                      width="44"
                      height="12"
                      fill="none"
                      stroke="#C5A059"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="171"
                      y="185"
                      width="44"
                      height="12"
                      fill="none"
                      stroke="#C5A059"
                      strokeDasharray="3 2"
                    />
                  </svg>
                  <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#F4F0E8] bg-[#0D0D0D] px-3 py-1 border border-[#F4F0E8]/30 relative z-10">
                    Layer 02: Kachha Basted Trial &amp; Chalk Calibration
                  </span>
                </div>

                {/* Layer 3: Finished Outer Shell */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-[#161618]"
                  style={{
                    clipPath: `inset(${outerShellReveal}% 0 0 0)`,
                  }}
                >
                  <svg
                    viewBox="0 0 300 340"
                    className="w-72 h-80 relative z-10"
                  >
                    <path
                      d="M 75 50 L 126 34 L 150 135 L 174 34 L 225 50 L 245 278 L 150 296 L 55 278 Z"
                      fill="#1F2024"
                      stroke="#C5A059"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M 126 34 L 98 102 L 150 155 L 202 102 L 174 34"
                      fill="#27292E"
                      stroke="#C5A059"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M 176 116 Q 194 112 210 119"
                      fill="none"
                      stroke="#F4F0E8"
                      strokeWidth="2"
                    />
                    <circle cx="150" cy="175" r="4.5" fill="#C5A059" />
                    <circle cx="150" cy="215" r="4.5" fill="#C5A059" />
                  </svg>
                  <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#C5A059] bg-[#0D0D0D] px-3 py-1 border border-[#C5A059]/40 relative z-10">
                    Layer 01: Finished Raymond Super 180s Exterior
                  </span>
                </div>

                {/* Dynamic Hotspot Pin */}
                <div
                  className="absolute z-20 transition-all duration-500 flex items-center gap-2 pointer-events-none"
                  style={{
                    left: `${activeStage.hotspot.x}%`,
                    top: `${activeStage.hotspot.y}%`,
                  }}
                >
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#C5A059] border-2 border-[#0D0D0D]" />
                  </span>
                  <span className="hidden sm:inline-block bg-[#0D0D0D]/95 border border-[#C5A059] px-2.5 py-1 font-mono-tech text-[10px] text-[#F4F0E8] whitespace-nowrap">
                    {activeStage.hotspot.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-3 gap-3">
                {ANATOMY_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <div
                      key={stage.id}
                      className={`p-3 border transition-all duration-300 ${
                        isActive
                          ? 'border-[#C5A059] bg-[#C5A059]/10'
                          : 'border-[#F4F0E8]/10 bg-[#121212]/60 opacity-50'
                      }`}
                    >
                      <p className="font-mono-tech text-[10px] text-[#C5A059]">
                        {stage.step}
                      </p>
                      <p className="font-mono-tech text-[11px] text-[#F4F0E8] truncate mt-1">
                        {stage.tag}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="border border-[#F4F0E8]/15 bg-[#121212] p-7 sm:p-9 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs tracking-widest text-[#C5A059]">
                    {activeStage.tag}
                  </span>
                  <Layers className="w-4 h-4 text-[#C5A059]" />
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F4F0E8] leading-tight">
                  {activeStage.title}
                </h3>

                <p className="font-editorial italic text-lg text-[#C5A059]">
                  {activeStage.subtitle}
                </p>

                <p className="text-[#A39E93] text-sm sm:text-base leading-relaxed">
                  {activeStage.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F4F0E8]/10">
                  {activeStage.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A39E93]">
                        {spec.label}
                      </p>
                      <p className="font-mono-tech text-xs text-[#F4F0E8] mt-1">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}