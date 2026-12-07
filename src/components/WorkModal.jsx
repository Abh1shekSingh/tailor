import React, { useState } from 'react';
import { X, Check, Camera } from 'lucide-react';

export default function WorkModal({ activeWork, onClose, scrollToSection }) {
  const [imgError, setImgError] = useState(false);

  if (!activeWork) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D0D0D]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full border border-[#C5A059]/50 bg-[#121212] relative grid grid-cols-1 md:grid-cols-12 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close specification dossier"
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#0D0D0D]/80 border border-[#F4F0E8]/20 hover:border-[#C5A059] flex items-center justify-center text-[#F4F0E8] hover:text-[#C5A059] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left 5 Columns: Full Garment Photo */}
        <div className="md:col-span-5 bg-[#0A0A0A] border-b md:border-b-0 md:border-r border-[#F4F0E8]/10 relative min-h-[280px] sm:min-h-[420px]">
          {imgError ? (
            <img
              src={activeWork.image}
              alt={activeWork.imageAlt || activeWork.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <Camera className="w-7 h-7 text-[#C5A059]/60 mb-2" />
              <p className="font-mono-tech text-[11px] text-[#A39E93]">
                public{activeWork.image}
              </p>
            </div>
          )}
        </div>

        {/* Right 7 Columns: Sartorial Specifications */}
        <div className="md:col-span-7 p-7 sm:p-9 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <span className="font-mono-tech text-xs tracking-widest text-[#C5A059]">
                {activeWork.plate} // {activeWork.category}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#F4F0E8] mt-2">
                {activeWork.title}
              </h3>
              <p className="font-mono-tech text-xs text-[#A39E93] mt-1">
                {activeWork.fabric}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-[#F4F0E8]/10 py-4">
              <div>
                <span className="block font-mono-tech text-[10px] uppercase text-[#A39E93]">
                  Atelier Time
                </span>
                <span className="font-mono-tech text-sm text-[#F4F0E8]">
                  {activeWork.hours}
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[10px] uppercase text-[#A39E93]">
                  Handwork Density
                </span>
                <span className="font-mono-tech text-sm text-[#C5A059]">
                  {activeWork.stitches}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#C5A059]">
                Sartorial Construction Notes
              </p>
              <ul className="space-y-2.5">
                {activeWork.details.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-[#F4F0E8]/90"
                  >
                    <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                onClose();
                scrollToSection('showroom');
              }}
              className="bg-[#C5A059] text-[#0D0D0D] px-5 py-2.5 font-mono-tech text-xs tracking-widest uppercase cursor-pointer"
            >
              Inquire at Gurdaspur Showroom
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}