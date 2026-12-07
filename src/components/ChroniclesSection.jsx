import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/atelierData';

export default function ChroniclesSection() {
  return (
    <section
      id="chronicles"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#0D0D0D]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="font-mono-tech text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-3">
            04 // Patron Chronicles
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl text-[#F4F0E8]">
            Worn Across Punjab’s Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="border border-[#F4F0E8]/15 bg-[#121212] p-8 flex flex-col justify-between relative"
            >
              <div>
                <Quote className="w-8 h-8 text-[#C5A059]/40 mb-6" />
                <p className="font-editorial text-xl sm:text-2xl text-[#F4F0E8] leading-relaxed italic mb-8">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="pt-6 border-t border-[#F4F0E8]/10">
                <p className="font-editorial text-xl text-[#C5A059]">
                  {item.patron}
                </p>
                <p className="font-mono-tech text-[11px] text-[#A39E93] mt-0.5">
                  {item.location}
                </p>
                <div className="mt-3 inline-block bg-[#0D0D0D] border border-[#C5A059]/30 px-2.5 py-1">
                  <span className="font-mono-tech text-[10px] text-[#F4F0E8]">
                    {item.commission}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}