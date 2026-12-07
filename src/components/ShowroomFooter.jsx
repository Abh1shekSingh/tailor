import React from 'react';
import { Sparkles, Phone, MapPin, Clock } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/atelierData';

export default function ShowroomFooter() {
  return (
    <footer
      id="showroom"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="border border-[#C5A059]/35 bg-[#121212] p-8 sm:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#8A1C1C]/20 border border-[#8A1C1C] px-3 py-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#F4F0E8]">
                In-Store Fittings Only • No Online Guesswork
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-6xl text-[#F4F0E8] leading-tight">
              True Bespoke Begins at the Cutting Table.
            </h2>

            <p className="text-[#A39E93] text-base leading-relaxed max-w-xl">
              Bespoke tailoring cannot be automated through an online size chart.
              Step into{' '}
              <span className="text-[#F4F0E8]">
                The Raymond Shop, Gurdaspur
              </span>{' '}
              to feel over 1,200 heritage fabric bolts in person and have your
              32 anatomical measurements drafted by Masterji.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#d4b06a] text-[#0D0D0D] px-6 py-3.5 font-mono-tech text-xs tracking-widest uppercase font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call the Atelier Desk</span>
              </a>
              <a
                href={SHOWROOM_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-[#F4F0E8]/30 hover:border-[#C5A059] text-[#F4F0E8] px-6 py-3.5 font-mono-tech text-xs tracking-widest uppercase transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span>Directions to Showroom</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#F4F0E8]/15 pt-8 lg:pt-0 lg:pl-12 space-y-6">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5A059] mb-1">
                Atelier Location
              </p>
              <p className="font-editorial text-2xl text-[#F4F0E8]">
                {SHOWROOM_INFO.venueName}
              </p>
              <p className="text-sm text-[#A39E93] mt-1">
                {SHOWROOM_INFO.address}
              </p>
            </div>

            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C5A059] mb-1">
                Showroom &amp; Trial Hours
              </p>
              <div className="flex items-center gap-2 text-sm text-[#F4F0E8]">
                <Clock className="w-4 h-4 text-[#C5A059]" />
                <span>{SHOWROOM_INFO.hours}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F4F0E8]/10 flex items-center justify-between font-mono-tech text-[10px] text-[#A39E93]">
              <span>CRAFTED FOR GURDASPUR</span>
              <span>RAYMOND HERITAGE // 1925</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}