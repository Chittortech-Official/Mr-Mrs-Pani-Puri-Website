'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryItems } from '../data/menu';
import { MOTION_EASE, Reveal } from './MotionPrimitives';

export default function GallerySection() {
  const [selected, setSelected] = useState(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const aspectHeights = {
    tall: 'h-64 sm:h-80',
    square: 'h-48 sm:h-60',
    wide: 'h-44 sm:h-52',
  };

  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
        {galleryItems.map((item, idx) => (
          <Reveal
            key={item.id}
            delay={Math.min(idx * 0.05, 0.3)}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setSelected(item)}
              aria-label={`View ${item.caption} in lightbox`}
              className="group relative w-full block rounded-2xl overflow-hidden bg-[#EAE0D0] border border-[#EAE0D0] shadow-xs hover:shadow-lg transition-shadow text-left"
            >
              <div className={`relative w-full ${aspectHeights[item.aspect] || 'h-56'}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-2 text-white">
                    <span className="font-display font-bold text-xs sm:text-sm leading-snug">
                      {item.caption}
                    </span>
                    <ZoomIn size={16} className="shrink-0 text-[#F59E0B]" />
                  </div>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#1F1A18] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#C4161C] text-white flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>

              <div className="relative w-full h-[60vh] sm:h-[70vh] bg-black">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-4 text-white border-t border-white/10">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg">
                    {selected.caption}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70">{selected.alt}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

