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
        className="w-full max-w-md mx-auto max-h-[92vh] bg-white rounded-t-3xl overflow-hidden flex flex-col shadow-2xl border-t border-[#F3EDE2] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Drag Handle Bar */}
        <div className="pt-2 pb-1 flex justify-center shrink-0 bg-white">
          <div className="w-10 h-1 bg-[#D1C7BA] rounded-full" />
        </div>

        {/* Scrollable Content Container */}
        <div className="overflow-y-auto max-h-[calc(92vh-16px)]">
          {/* 1. Large Food Image (Hero) */}
          <div className="relative w-full aspect-[4/3] xs:aspect-[16/10] overflow-hidden bg-[#FAF7F2]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />

            {/* Subtle Haldiram-style veg square indicator on image */}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm p-1 rounded border border-[#22c55e] shadow-xs">
              <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md shadow-md z-10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Details Body */}
          <div className="p-4 xs:p-5">
            {/* 2. Food Name */}
            <h2
              id="food-modal-title"
              className="font-serif font-bold text-xl xs:text-2xl text-[#1F2937] leading-snug mb-1"
            >
              {item.name}
            </h2>

            {/* 3. Category */}
            <p className="text-xs font-semibold text-[#8B7E74] uppercase tracking-wider mb-2.5">
              {item.categoryName}
            </p>

            {/* 4. Price */}
            <div className="flex items-baseline gap-2 mb-2.5">
              <span className="font-serif text-2xl xs:text-3xl font-black text-[#C4161C]">
                ₹{item.price}/-
              </span>
            </div>

            {/* 5. Vegetarian Indicator */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-bold mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0" />
              <span>100% Veg</span>
            </div>

            {/* 6. Product Description */}
            <p className="text-xs xs:text-sm text-[#4B5563] leading-relaxed mb-5 font-normal">
              {item.desc}
            </p>

            {/* 7. Order on WhatsApp (Primary Action CTA) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white text-xs xs:text-sm font-bold tracking-wider uppercase transition-all shadow-md"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
