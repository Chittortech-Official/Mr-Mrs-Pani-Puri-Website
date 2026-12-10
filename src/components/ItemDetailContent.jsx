'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MessageCircle,
  Plus,
  Minus,
  MapPin,
  Flame,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { siteConfig, getItemWhatsAppUrl } from '../config/site';
import { getRelatedItems } from '../data/menu';

function VegBadge() {
  return (
    <span
      title="100% Pure Veg"
      aria-label="Pure Vegetarian"
      className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] border-2 border-[#15803D] bg-white shrink-0"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
    </span>
  );
}

export default function ItemDetailContent({
  item,
  isSheet = false,
  onSelectRelated,
}) {
  const [qty, setQty] = useState(1);
  const prefersReduced = useReducedMotion();

  if (!item) return null;

  const related = getRelatedItems(item);
  const totalPrice = item.price * qty;
  const whatsappUrl = getItemWhatsAppUrl(item.name, totalPrice, qty);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Grid: Image + Core Info */}
      <div
        className={
          isSheet
            ? 'space-y-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'
        }
      >
        {/* Hero Image with Shared layoutId on Desktop */}
        <motion.div
          layoutId={
            !isSheet && !prefersReduced
              ? `dish-image-${item.slug}`
              : undefined
          }
          className={`relative w-full overflow-hidden bg-[#F7F1E5] border border-[#EAE0D0] shadow-md ${
            isSheet
              ? 'h-56 rounded-2xl'
              : 'lg:col-span-6 h-72 sm:h-96 lg:h-[440px] rounded-3xl'
          }`}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {item.tag && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F59E0B] text-[#1F1A18] text-xs font-extrabold uppercase tracking-wide shadow-sm">
              {item.tag}
            </span>
          )}
        </motion.div>

        {/* Details Column */}
        <div className={isSheet ? 'space-y-4' : 'lg:col-span-6 space-y-5'}>
          <div className="flex items-center gap-2.5">
            <VegBadge />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C]">
              {item.categoryName}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <h1
              className={`font-display font-extrabold text-[#1F1A18] leading-tight ${
                isSheet ? 'text-2xl' : 'text-3xl sm:text-5xl'
              }`}
            >
              {item.name}
            </h1>
            <span className="shrink-0 px-4 py-1.5 rounded-full bg-[#1F1A18] text-white font-display font-bold text-lg sm:text-xl">
              ₹{item.price}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#5E544F] leading-relaxed">
            {item.desc}
          </p>

          {/* Ingredients (from data/menu.js or TODO placeholder) */}
          <div className="rounded-2xl bg-[#F7F1E5] border border-[#EAE0D0] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1F1A18]">
              <Sparkles size={14} className="text-[#C4161C]" />
              <span>Ingredients</span>
            </div>
            {Array.isArray(item.ingredients) && item.ingredients.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3 py-1 rounded-full bg-white border border-[#EAE0D0] text-xs font-semibold text-[#1F1A18]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs font-semibold text-[#9E1116] bg-white/80 border border-dashed border-[#C4161C]/40 rounded-xl px-3 py-2">
                TODO: Add verified ingredients list in <code>src/data/menu.js</code>
              </p>
            )}
          </div>

          {/* Spice Level Dots (from data/menu.js or TODO placeholder) */}
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-white border border-[#EAE0D0] p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1F1A18]">
              <Flame size={15} className="text-[#C4161C]" />
              <span>Spice Level</span>
            </div>
            {typeof item.spiceLevel === 'number' ? (
              <div
                className="flex items-center gap-1.5"
                aria-label={`Spice level ${item.spiceLevel} out of 5`}
              >
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-3 h-3 rounded-full ${
                      lvl <= item.spiceLevel ? 'bg-[#C4161C]' : 'bg-[#EAE0D0]'
                    }`}
                  />
                ))}
              </div>
            ) : (
              <span className="text-xs font-semibold text-[#9E1116] bg-[#F7F1E5] border border-dashed border-[#C4161C]/40 rounded-full px-3 py-1">
                TODO: Set spiceLevel (1–5)
              </span>
            )}
          </div>

          {/* Served Fresh At Note */}
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5E544F] px-1">
            <MapPin size={16} className="text-[#C4161C] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#1F1A18]">Served fresh at:</strong>{' '}
              {siteConfig.servedFreshAt}
            </span>
          </div>

          {/* Quantity +/- Selector & Sticky WhatsApp CTA */}
          <div className="sticky bottom-0 z-10 bg-[#FDFBF7]/95 backdrop-blur-md pt-3 pb-2 border-t border-[#EAE0D0] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between sm:justify-center gap-3 px-3 py-1.5 min-h-[48px] rounded-full bg-[#F7F1E5] border border-[#EAE0D0]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#EAE0D0] flex items-center justify-center text-[#1F1A18]"
              >
                <Minus size={16} />
              </button>
              <span className="font-display font-bold text-base w-6 text-center tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#EAE0D0] flex items-center justify-center text-[#1F1A18]"
              >
                <Plus size={16} />
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#C4161C]/25 transition-all active:scale-[0.97] btn-shine"
            >
              <MessageCircle size={18} />
              <span>Order on WhatsApp • ₹{totalPrice}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Pairs Well With (2-3 related items) */}
      {related.length > 0 && (
        <div className="pt-4 border-t border-[#EAE0D0]">
          <h2 className="font-display font-bold text-lg sm:text-xl text-[#1F1A18] mb-3.5">
            Pairs well with
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {related.map((rel) =>
              isSheet && onSelectRelated ? (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => {
                    setQty(1);
                    onSelectRelated(rel);
                  }}
                  className="flex items-center gap-3 p-2.5 min-h-[56px] rounded-2xl bg-white border border-[#EAE0D0] hover:border-[#C4161C] text-left transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F7F1E5] shrink-0">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      loading="lazy"
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold text-sm text-[#1F1A18] truncate">
                      {rel.name}
                    </p>
                    <p className="text-xs font-bold text-[#C4161C]">₹{rel.price}</p>
                  </div>
                  <ArrowRight size={15} className="text-[#5E544F] shrink-0" />
                </button>
              ) : (
                <Link
                  key={rel.slug}
                  href={`/menu/item/${rel.slug}`}
                  className="flex items-center gap-3 p-2.5 min-h-[56px] rounded-2xl bg-white border border-[#EAE0D0] hover:border-[#C4161C] text-left transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F7F1E5] shrink-0">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      loading="lazy"
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold text-sm text-[#1F1A18] truncate">
                      {rel.name}
                    </p>
                    <p className="text-xs font-bold text-[#C4161C]">₹{rel.price}</p>
                  </div>
                  <ArrowRight size={15} className="text-[#5E544F] shrink-0" />
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

