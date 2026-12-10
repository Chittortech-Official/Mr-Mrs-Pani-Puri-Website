import React from 'react';
import { marqueeItems } from '../data/menu';

export default function MarqueeStrip() {
  const loopItems = [...marqueeItems, ...marqueeItems];

  return (
    <div
      tabIndex={0}
      aria-label="Signature dishes: Pani Puri, 5 RO Waters, Dahi Chaat, Chilled Cups, Morning Kachori, Thick Shakes, Hot Coffee"
      className="marquee-wrapper relative bg-[#1F1A18] text-[#FDFBF7] border-y border-[#382F2B] min-h-[48px] py-3 flex items-center overflow-hidden select-none focus-visible:outline-[#E8A317]"
    >
      <div className="animate-marquee flex items-center gap-7 sm:gap-10">
        {loopItems.map((item, index) => (
          <div
            key={`${item.label}-${index}`}
            className="flex items-center gap-3 shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full bg-[#E8A317]"
              aria-hidden="true"
            />
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#FDFBF7]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
