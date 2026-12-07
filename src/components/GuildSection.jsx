import React, { useState } from 'react';
import { Users, Compass } from 'lucide-react';
import { ATELIER_TEAM } from '../data/atelierData';

function ArtisanCard({ member }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-interactive="true"
      className="group border border-[#F4F0E8]/15 hover:border-[#C5A059]/70 bg-[#121212] flex flex-col justify-between transition-all duration-500 overflow-hidden"
    >
      <div>
        {/* Top Code Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#F4F0E8]/10 bg-[#0D0D0D]">
          <span className="font-mono-tech text-[10px] tracking-widest text-[#C5A059]">
            {member.code}
          </span>
          <Users className="w-3.5 h-3.5 text-[#A39E93] group-hover:text-[#C5A059] transition-colors" />
        </div>

        {/* Artisan Editorial Portrait */}
        <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F4F0E8]/10 bg-[#0A0A0A]">
          {!imgError && member.image ? (
            <img
              src={member.image}
              alt={member.imageAlt || member.name}
              onError={() => setImgError(true)}
              loading="lazy"
              className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#141311]">
              <Compass className="w-8 h-8 text-[#C5A059]/60" />
            </div>
          )}

          {/* Subtle Bottom Vignette & Experience Tag */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-90 pointer-events-none" />
          <span className="absolute bottom-3 left-4 bg-[#0D0D0D]/90 backdrop-blur-sm border border-[#C5A059]/35 px-2.5 py-1 font-mono-tech text-[10px] text-[#F4F0E8]">
            {member.experience}
          </span>
        </div>

        {/* Artisan Bio & Role */}
        <div className="p-6 pb-4">
          <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5A059] mb-1">
            {member.role}
          </p>
          <h3 className="font-editorial text-2xl text-[#F4F0E8] mb-3 group-hover:text-[#C5A059] transition-colors">
            {member.name}
          </h3>
          <p className="text-sm text-[#A39E93] leading-relaxed">
            {member.bio}
          </p>
        </div>
      </div>

      {/* Bottom Craft Metadata */}
      <div className="px-6 pb-6 pt-4 border-t border-[#F4F0E8]/10 space-y-2.5">
        <div>
          <span className="block font-mono-tech text-[9px] uppercase tracking-wider text-[#A39E93]">
            Signature Domain
          </span>
          <span className="font-mono-tech text-[11px] text-[#F4F0E8]">
            {member.specialty}
          </span>
        </div>
        <div>
          <span className="block font-mono-tech text-[9px] uppercase tracking-wider text-[#A39E93]">
            Primary Instrument
          </span>
          <span className="font-mono-tech text-[11px] text-[#C5A059]">
            {member.tool}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GuildSection() {
  return (
    <section id="guild" className="py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-3">
              03 // Hands Behind The Needle
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl text-[#F4F0E8]">
              The Atelier Guild
            </h2>
          </div>
          <p className="max-w-md text-[#A39E93] text-sm leading-relaxed">
            A true bespoke coat is never rushed by a single assembly line. Four
            dedicated specialists at Raymond Gurdaspur steward every garment
            from chalk draft to final steam press.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ATELIER_TEAM.map((member) => (
            <ArtisanCard key={member.code} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}