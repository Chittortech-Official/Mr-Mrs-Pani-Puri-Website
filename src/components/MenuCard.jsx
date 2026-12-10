'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { getItemWhatsAppUrl } from '../config/site';
import { useItemSheet } from './ClientShell';

function VegBadge() {
  return (
    <span
      title="100% Pure Veg"
      aria-label="Pure Vegetarian"
      className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] border-[#15803D] bg-white shrink-0"
    >
      <span className="w-2 h-2 rounded-full bg-[#15803D]" />
    </span>
  );
}

/**
 * Reusable MenuCard:
 * - Mobile (<768px): opens Framer Motion bottom sheet via useItemSheet()
 * - Desktop (>=768px): navigates to /menu/item/[slug] with shared layoutId image transition
 */
export default function MenuCard({ item, variant = 'compact' }) {
  const prefersReduced = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const { openItemSheet } = useItemSheet();

  const orderUrl = getItemWhatsAppUrl(item.name, item.price);
  const isFeatured = variant === 'featured';
  const isBestseller = variant === 'bestseller';

  const handleCardOpen = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      openItemSheet(item);
      return;
    }
    if (
      typeof window !== 'undefined' &&
      (pathname === '/menu' || pathname.startsWith('/menu/'))
    ) {
      try {
        sessionStorage.setItem('mrmrs_menu_scroll', String(window.scrollY));
      } catch {
        // ignore storage errors
      }
    }
    router.push(`/menu/item/${item.slug}`);
  };

  const hoverAnimation =
    !prefersReduced && isBestseller
      ? { y: -6, rotate: -0.75, transition: { duration: 0.25 } }
      : !prefersReduced
      ? { y: -4, transition: { duration: 0.22 } }
      : undefined;

  if (isFeatured) {
    return (
      <motion.article
        data-cursor="order"
        whileHover={hoverAnimation}
        onClick={handleCardOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardOpen();
          }
        }}
        className="group cursor-pointer relative bg-white rounded-3xl border border-[#EAE0D0] shadow-sm md:hover:shadow-xl transition-shadow overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <motion.div
          layoutId={!prefersReduced ? `dish-image-${item.slug}` : undefined}
          className="relative md:col-span-6 h-56 sm:h-64 md:h-auto min-h-[240px] bg-[#F7F1E5] overflow-hidden"
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 md:group-hover:scale-105"
          />
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            {item.tag && (
              <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-[#1F1A18] text-xs font-extrabold uppercase tracking-wide shadow-sm">
                {item.tag}
              </span>
            )}
          </div>
          <div className="absolute bottom-3.5 right-3.5 px-4 py-1.5 rounded-full bg-[#1F1A18] text-white font-display font-bold text-base shadow-md">
            ₹{item.price}
          </div>
        </motion.div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <VegBadge />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C4161C]">
                Chef&apos;s Spotlight
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1F1A18] leading-tight mb-2.5">
              {item.name}
            </h3>
            <p className="text-sm sm:text-base text-[#5E544F] leading-relaxed">
              {item.desc}
            </p>
          </div>

          <div className="pt-2">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-sm shadow-sm md:hover:shadow-md transition-all active:scale-[0.97] btn-shine"
            >
              <MessageCircle size={17} />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      data-cursor="order"
      whileHover={hoverAnimation}
      onClick={handleCardOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardOpen();
        }
      }}
      className={`group cursor-pointer relative bg-white rounded-3xl border border-[#EAE0D0] shadow-sm md:hover:shadow-xl transition-shadow flex flex-col justify-between p-4 sm:p-5 ${
        isBestseller ? 'w-[280px] sm:w-auto shrink-0 snap-start' : 'w-full'
      }`}
    >
      <div>
        <div className="relative mb-5">
          <motion.div
            layoutId={!prefersReduced ? `dish-image-${item.slug}` : undefined}
            className={`relative w-full h-44 sm:h-48 bg-[#F7F1E5] overflow-hidden ${
              isBestseller
                ? 'rounded-[2rem_1rem_2.5rem_1.25rem]'
                : 'rounded-2xl'
            }`}
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 md:group-hover:scale-105"
            />
          </motion.div>

          {item.tag && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FDFBF7]/95 backdrop-blur-xs text-[#C4161C] border border-[#EAE0D0] text-[11px] font-extrabold uppercase tracking-wide shadow-xs">
              {item.tag}
            </span>
          )}

          <div className="absolute -bottom-3 right-3 px-3.5 py-1 rounded-full bg-[#1F1A18] text-white font-display font-bold text-sm shadow-md border-2 border-white">
            ₹{item.price}
          </div>
        </div>

        <div className="flex items-start gap-2 mb-1.5">
          <div className="mt-1">
            <VegBadge />
          </div>
          <h3 className="font-display font-bold text-lg text-[#1F1A18] leading-snug">
            {item.name}
          </h3>
        </div>

        <p className="text-sm text-[#5E544F] leading-relaxed line-clamp-2 mb-4">
          {item.desc}
        </p>
      </div>

      <a
        href={orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 min-h-[44px] rounded-full bg-[#F7F1E5] md:hover:bg-[#C4161C] text-[#1F1A18] md:hover:text-white border border-[#EAE0D0] md:hover:border-[#C4161C] font-bold text-sm transition-colors active:scale-[0.97] btn-shine"
      >
        <MessageCircle size={16} />
        <span>Order on WhatsApp</span>
      </a>
    </motion.article>
  );
}
