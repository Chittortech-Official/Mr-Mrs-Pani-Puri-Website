'use client';

import React from 'react';
import Link from 'next/link';
import { UtensilsCrossed, MessageCircle, MapPin } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/site';

export default function StickyOrderBar() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to place an order.`
  );

  return (
    <nav
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDFBF7]/85 backdrop-blur-lg border-t border-[#EAE0D0] shadow-[0_-8px_24px_rgba(31,26,24,0.08)] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 items-center gap-2">
        <Link
          href="/menu"
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-xl text-[#1F1A18] hover:text-[#C4161C] text-xs font-bold transition-colors"
        >
          <UtensilsCrossed size={18} />
          <span>Menu</span>
        </Link>

        {/* Primary Raised WhatsApp CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="-mt-5 flex items-center justify-center gap-1.5 min-h-[48px] px-3 rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-xs shadow-lg shadow-[#C4161C]/30 border-2 border-[#FDFBF7] active:scale-[0.97] transition-transform"
        >
          <MessageCircle size={17} />
          <span>Order</span>
        </a>

        <Link
          href="/visit"
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-xl text-[#1F1A18] hover:text-[#C4161C] text-xs font-bold transition-colors"
        >
          <MapPin size={18} />
          <span>Call / Map</span>
        </Link>
      </div>
    </nav>
  );
}
