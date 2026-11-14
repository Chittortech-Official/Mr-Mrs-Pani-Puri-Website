'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, MessageCircle } from 'lucide-react';
import { restaurantInfo } from '../data/restaurantData';

export default function MobileFoodDetailModal({ item, onClose }) {
  // Prevent body scroll while modal is open
  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [item]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello Mr Mrs Panipuriwala! I would like to order: *${item.name}* (₹${item.price}/-).`
  );
  const whatsappUrl = `https://wa.me/${restaurantInfo.whatsapp}?text=${whatsappMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 sm:hidden flex items-end justify-center bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
    >
      {/* Bottom Sheet Container */}
      <div
        className="w-full max-w-md mx-auto max-h-[88vh] bg-[#FCFBF8] rounded-t-[28px] overflow-hidden flex flex-col shadow-2xl border-t border-[#E8DFD0] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable Content Container */}
        <div className="overflow-y-auto max-h-[88vh] flex flex-col">
          {/* 1. Food Image Hero Section */}
          <div className="relative w-full h-52 xs:h-60 shrink-0 bg-[#F2EDE4] overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 420px"
              priority
            />

            {/* Gradient shadow for top controls visibility */}
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

            {/* Top Sheet Drag Indicator */}
            <div className="absolute top-2.5 inset-x-0 flex justify-center pointer-events-none">
              <div className="w-10 h-1 bg-white/70 rounded-full shadow-xs backdrop-blur-xs" />
            </div>

            {/* 5. Subtle 100% Veg Badge on Image */}
            <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-2 py-1 rounded-md border border-emerald-600/40 shadow-xs flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 border border-emerald-600 flex items-center justify-center rounded-[2px] bg-white">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </span>
              <span className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase">100% Veg</span>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md shadow-md z-10 transition-transform active:scale-90"
            >
              <X size={18} />
            </button>
          </div>

          {/* Details Body */}
          <div className="p-4 xs:p-5 flex-1 flex flex-col justify-between">
            <div>
              {/* 3. Category & 5. Veg Row */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#9A3412] bg-[#FFEDD5] px-2.5 py-0.5 rounded-full border border-[#FED7AA]">
                  {item.categoryName}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  ● 100% Veg
                </span>
              </div>

              {/* 2. Food Name & 4. Price Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2
                  id="food-modal-title"
                  className="font-serif font-bold text-xl xs:text-2xl text-[#1C1917] leading-snug"
                >
                  {item.name}
                </h2>
                <div className="text-right shrink-0">
                  <span className="font-serif text-2xl xs:text-3xl font-black text-[#991B1B]">
                    ₹{item.price}/-
                  </span>
                </div>
              </div>

              {/* 6. Product Description */}
              <div className="bg-white border border-[#EADBCC] rounded-2xl p-3.5 shadow-xs mb-4">
                <p className="text-xs xs:text-sm text-[#44403C] leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* 7. Order on WhatsApp Primary CTA */}
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white text-sm font-bold tracking-wide uppercase transition-all shadow-md shadow-[#25D366]/20"
              >
                <MessageCircle size={19} className="shrink-0" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
