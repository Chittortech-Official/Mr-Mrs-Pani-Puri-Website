import React from 'react';
import { marqueeItems } from '../data/menu';

export default function MarqueeStrip() {
  const loopItems = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-label="Signature dishes marquee"
      className="marquee-wrapper relative bg-[#1F1A18] text-[#FDFBF7] border-y border-[#382F2B] py-3.5 overflow-hidden select-none"
    >
      <div className="animate-marquee flex items-center gap-8 sm:gap-12">
        {loopItems.map((item, index) => (
          <div
            key={`${item.label}-${index}`}
            className="flex items-center gap-3 shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              {item.label}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-[#F59E0B]">
              {item.accent}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

