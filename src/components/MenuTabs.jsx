'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { menuCategories, menuItems } from '../data/menu';
import MenuCard from './MenuCard';
import { MOTION_EASE } from './MotionPrimitives';

export default function MenuTabs() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const prefersReduced = useReducedMotion();

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );
  const [featuredItem, ...restItems] = filteredItems;

  return (
    <div>
      {/* Horizontal Scrollable Category Tabs on Mobile, Wrapped on Desktop */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
      >
        {menuCategories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative shrink-0 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-bold transition-colors ${
                isActive
                  ? 'text-white'
                  : 'text-[#5E544F] hover:text-[#1F1A18] bg-[#F7F1E5]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeMenuTab"
                  transition={
                    prefersReduced
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[#C4161C] shadow-sm"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Filter Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
          className="space-y-6"
        >
          {featuredItem && (
            <MenuCard item={featuredItem} variant="featured" />
          )}

          {restItems.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {restItems.map((item) => (
                <MenuCard key={item.id} item={item} variant="compact" />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

