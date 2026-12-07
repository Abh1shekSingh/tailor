import React, { useState } from 'react';
import { Eye, ArrowUpRight, Camera } from 'lucide-react';
import { SELECTED_WORKS } from '../data/atelierData';

function WorkCard({ work, idx, onSelectWork }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onSelectWork(work)}
      data-interactive="true"
      className={`group border border-[#F4F0E8]/15 hover:border-[#C5A059] bg-[#121212] transition-all duration-500 cursor-pointer flex flex-col justify-between ${
        idx % 2 === 1 ? 'md:translate-y-12' : ''
      }`}
    >
      {/* Portrait Garment Photography Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F4F0E8]/10 bg-[#0A0A0A]">
        {imgError ? (
          <img
            src={work.image}
            alt={work.imageAlt || work.title}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-center grayscale-[18%] contrast-[1.06] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#141311]">
            <Camera className="w-8 h-8 text-[#C5A059]/60 mb-3" />
            <p className="font-mono-tech text-xs text-[#F4F0E8]">
              Place photo at <span className="text-[#C5A059]">public{work.image}</span>
            </p>
          </div>
        )}

        {/* Top & Bottom Editorial Vignette for Legible Badges */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/75 via-transparent to-[#0D0D0D]/85 pointer-events-none" />

        {/* Top Metadata Bar */}
        <div className="absolute top-5 inset-x-5 z-10 flex justify-between items-center">
          <span className="font-mono-tech text-[11px] tracking-widest bg-[#0D0D0D]/90 backdrop-blur-sm border border-[#C5A059]/40 px-3 py-1 text-[#C5A059]">
            {work.plate}
          </span>
          <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#F4F0E8] bg-[#0D0D0D]/85 backdrop-blur-sm px-2.5 py-1 border border-[#F4F0E8]/15">
            {work.category}
          </span>
        </div>

        {/* Center Inspect Pill on Hover */}
        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="inline-flex items-center gap-2 bg-[#0D0D0D]/90 border border-[#C5A059] px-4 py-2 text-[#C5A059] font-mono-tech text-[11px] tracking-widest uppercase">
            <Eye className="w-4 h-4" />
            <span>Inspect Tailoring</span>
          </div>
        </div>

        {/* Bottom Stitch & Hours Bar */}
        <div className="absolute bottom-5 inset-x-5 z-10 flex justify-between items-center font-mono-tech text-[11px] text-[#F4F0E8]/90">
          <span>{work.hours}</span>
          <span className="text-[#C5A059]">{work.stitches}</span>
        </div>
      </div>

      {/* Editorial Card Body */}
      <div className="p-7 sm:p-8 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4F0E8] group-hover:text-[#C5A059] transition-colors">
            {work.title}
          </h3>
          <ArrowUpRight className="w-5 h-5 text-[#C5A059] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>

        <p className="font-mono-tech text-xs text-[#C5A059]">{work.fabric}</p>

        <p className="text-sm text-[#A39E93] leading-relaxed">
          {work.clientNote}
        </p>
      </div>
    </article>
  );
}

export default function WorksSection({ onSelectWork }) {
  return (
    <section id="works" className="py-24 md:py-32 px-6 md:px-12 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-3">
              02 // The Sartorial Archive
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl text-[#F4F0E8]">
              Masterji&apos;s Selected Works
            </h2>
          </div>
          <p className="max-w-md text-[#A39E93] text-sm leading-relaxed">
            Every coat, Bandhgala, and trouser is drafted from scratch at our
            Gurdaspur cutting table. Select any plate to inspect full stitch
            specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SELECTED_WORKS.map((work, idx) => (
            <WorkCard
              key={work.id}
              work={work}
              idx={idx}
              onSelectWork={onSelectWork}
            />
          ))}
        </div>
      </div>
    </section>
  );
}