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
  ShieldCheck,
  Clock,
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
    <div className="flex flex-col gap-8">
      {/* Top Grid: Image + Core Info */}
      <div
        className={
          isSheet
            ? 'space-y-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start'
        }
      >
        {/* Hero Image with Shared layoutId on Desktop */}
        <motion.div
          layoutId={
            !isSheet && !prefersReduced
              ? `dish-image-${item.slug}`
              : undefined
          }
          className={`relative w-full overflow-hidden bg-[#F7F1E5] border border-[#EAE0D0] shadow-lg ${
            isSheet
              ? 'h-56 rounded-2xl'
              : 'lg:col-span-6 h-72 sm:h-96 lg:h-[460px] rounded-[2rem]'
          }`}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

          {item.tag && (
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#F59E0B] text-[#1F1A18] text-xs font-extrabold uppercase tracking-wide shadow-md">
              {item.tag}
            </span>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-semibold">
              <ShieldCheck size={14} className="text-[#22C55E]" />
              <span>100% Pure Veg • RO Water</span>
            </span>
          </div>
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
              className={`font-display font-extrabold text-[#1F1A18] leading-[1.08] ${
                isSheet ? 'text-2xl' : 'text-3xl sm:text-5xl'
              }`}
            >
              {item.name}
            </h1>
            <span className="shrink-0 px-4 py-1.5 rounded-full bg-[#1F1A18] text-[#F59E0B] font-display font-extrabold text-lg sm:text-2xl shadow-sm">
              ₹{item.price}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#5E544F] leading-relaxed">
            {item.desc}
          </p>

          {/* Ingredients (rendered when available) */}
          {Array.isArray(item.ingredients) && item.ingredients.length > 0 && (
            <div className="rounded-2xl bg-[#F7F1E5] border border-[#EAE0D0] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1F1A18]">
                <Sparkles size={14} className="text-[#C4161C]" />
                <span>Ingredients</span>
              </div>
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
            </div>
          )}

          {/* Spice Level Dots (rendered when available) */}
          {typeof item.spiceLevel === 'number' && (
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-white border border-[#EAE0D0] p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1F1A18]">
                <Flame size={15} className="text-[#C4161C]" />
                <span>Spice Level</span>
              </div>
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
            </div>
          )}

          {/* Freshness & Location Card */}
          <div className="rounded-2xl bg-[#F7F1E5] border border-[#EAE0D0] p-4 space-y-2.5">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1F1A18]">
              <MapPin size={16} className="text-[#C4161C] shrink-0 mt-0.5" />
              <span>
                <strong>Served fresh at:</strong> {siteConfig.servedFreshAt}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE0D0] text-[11px] font-bold text-[#1F1A18]">
                <Clock size={12} className="text-[#C4161C]" />
                Prepared Fresh to Order
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE0D0] text-[11px] font-bold text-[#15803D]">
                <ShieldCheck size={12} />
                Hygienic Kitchen
              </span>
            </div>
          </div>

          {/* Full-width Quantity Bar + Full-width Order on WhatsApp CTA */}
          <div className="pt-2 flex flex-col gap-3">
            <div className="w-full flex items-center justify-between gap-4 px-4 py-2.5 rounded-2xl bg-[#F7F1E5] border border-[#EAE0D0]">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#5E544F] block">
                  Quantity
                </span>
                <span className="font-display font-bold text-sm text-[#1F1A18]">
                  Total: ₹{totalPrice}
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#EAE0D0] shadow-xs flex items-center justify-center text-[#1F1A18] transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-display font-extrabold text-lg w-8 text-center tabular-nums text-[#1F1A18]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#EAE0D0] shadow-xs flex items-center justify-center text-[#1F1A18] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-base whitespace-nowrap shadow-lg shadow-[#C4161C]/25 transition-all active:scale-[0.97] btn-shine"
            >
              <MessageCircle size={19} />
              <span>Order on WhatsApp • ₹{totalPrice}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Pairs Well With — Visual Swipe Cards on Mobile, 3-Col Grid on Desktop */}
      {related.length > 0 && (
        <div className="pt-6 border-t border-[#EAE0D0]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C4161C] block">
                Complete Your Craving
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#1F1A18]">
                Pairs Well With
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {related.map((rel) => {
              const cardContent = (
                <div className="group w-full h-full rounded-2xl bg-white border border-[#EAE0D0] hover:border-[#C4161C] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                  <div className="relative w-full h-28 sm:h-32 bg-[#F7F1E5] overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#1F1A18] text-white font-display font-bold text-xs shadow-sm">
                      ₹{rel.price}
                    </span>
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2">
                    <p className="font-display font-bold text-xs sm:text-sm text-[#1F1A18] truncate">
                      {rel.name}
                    </p>
                    <ArrowRight
                      size={14}
                      className="text-[#C4161C] shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              );

              return isSheet && onSelectRelated ? (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => {
                    setQty(1);
                    onSelectRelated(rel);
                  }}
                  className="text-left w-full"
                >
                  {cardContent}
                </button>
              ) : (
                <Link
                  key={rel.slug}
                  href={`/menu/item/${rel.slug}`}
                  className="block w-full"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
