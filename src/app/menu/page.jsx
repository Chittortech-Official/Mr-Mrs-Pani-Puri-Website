'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Sparkles, X } from 'lucide-react';
import { menuCategories, menuItems } from '../../data/menu';
import MenuCard from '../../components/MenuCard';
import { Section, Reveal } from '../../components/MotionPrimitives';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [query, setQuery] = useState('');
  const prefersReduced = useReducedMotion();

  // Restore scroll position when returning from /menu/item/[slug]
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('mrmrs_menu_scroll');
      if (saved) {
        const y = parseInt(saved, 10);
        if (!Number.isNaN(y)) {
          requestAnimationFrame(() => window.scrollTo(0, y));
        }
        sessionStorage.removeItem('mrmrs_menu_scroll');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (onlyBestsellers && !item.isBestseller) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, onlyBestsellers, query]);

  return (
    <Section variant="cream" className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
            100% Pure Vegetarian • RO Mineral Water
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#1F1A18] mb-3">
            Full Menu
          </h1>
          <p className="text-sm sm:text-base text-[#5E544F]">
            Tap any dish to view details, spice level, and order directly on
            WhatsApp.
          </p>
        </Reveal>

        {/* Search + Bestseller Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5E544F]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Pani Puri, Dahi Chaat, Biscoff, Momos..."
              aria-label="Search menu dishes"
              className="w-full min-h-[48px] pl-11 pr-10 rounded-full bg-white border border-[#EAE0D0] text-sm text-[#1F1A18] placeholder:text-[#5E544F]/70"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-[#5E544F] hover:text-[#1F1A18]"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBestsellers((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-full text-sm font-bold border transition-colors ${onlyBestsellers
                ? 'bg-[#F59E0B] border-[#F59E0B] text-[#1F1A18]'
                : 'bg-white border-[#EAE0D0] text-[#1F1A18] hover:bg-[#F7F1E5]'
              }`}
          >
            <Sparkles size={16} />
            <span>Bestsellers Only</span>
          </button>
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`relative shrink-0 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-bold transition-colors ${activeCategory === 'all'
                ? 'text-white'
                : 'text-[#5E544F] hover:text-[#1F1A18] bg-[#F7F1E5]'
              }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="menuPageChip"
                transition={
                  prefersReduced
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[#C4161C]"
              />
            )}
            <span className="relative z-10">All ({menuItems.length})</span>
          </button>

          {menuCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-bold transition-colors ${isActive
                    ? 'text-white'
                    : 'text-[#5E544F] hover:text-[#1F1A18] bg-[#F7F1E5]'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menuPageChip"
                    transition={
                      prefersReduced
                        ? { duration: 0.15 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#C4161C]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#EAE0D0] p-10 text-center space-y-3">
            <p className="font-display font-bold text-xl text-[#1F1A18]">
              No dishes matched your filter
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setOnlyBestsellers(false);
                setQuery('');
              }}
              className="px-6 py-2.5 min-h-[44px] rounded-full bg-[#C4161C] text-white font-bold text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} variant="compact" />
            ))}
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-[#EAE0D0] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5E544F]">
          <span>Showing {filteredItems.length} pure veg dishes</span>
          <Link
            href="/events"
            className="font-bold text-[#C4161C] hover:underline py-2"
          >
            Planning a party? Explore Live Chaat Catering →
          </Link>
        </div>
      </div>
    </Section>
  );
}
