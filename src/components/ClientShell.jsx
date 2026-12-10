'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  LayoutGroup,
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { X } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import StickyOrderBar from './StickyOrderBar';
import ItemDetailContent from './ItemDetailContent';
import { PageLoader, CustomCursor, MOTION_EASE } from './MotionPrimitives';

const ItemSheetContext = createContext({
  openItemSheet: () => {},
  closeItemSheet: () => {},
});

export function useItemSheet() {
  return useContext(ItemSheetContext);
}

export default function ClientShell({ children }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [sheetItem, setSheetItem] = useState(null);

  // Close mobile sheet on route change
  useEffect(() => {
    setSheetItem(null);
  }, [pathname]);

  useEffect(() => {
    if (sheetItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sheetItem]);

  return (
    <ItemSheetContext.Provider
      value={{
        openItemSheet: (item) => setSheetItem(item),
        closeItemSheet: () => setSheetItem(null),
      }}
    >
      <LayoutGroup>
        <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1F1A18]">
          <PageLoader />
          <CustomCursor />
          <Header />

          {/* Route Transition (fade + 12px y-shift under 300ms, non-blocking) */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              key={pathname}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              className="flex-1"
            >
              {children}
            </motion.main>
          </AnimatePresence>

          <Footer />
          <StickyOrderBar />

          {/* Mobile Item Detail Bottom Sheet (85vh, drag handle, swipe down to close) */}
          <AnimatePresence>
            {sheetItem && (
              <motion.div
                key="item-sheet-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSheetItem(null)}
                className="md:hidden fixed inset-0 z-[75] bg-black/60 backdrop-blur-xs flex items-end"
                role="dialog"
                aria-modal="true"
                aria-label={sheetItem.name}
              >
                <motion.div
                  key={sheetItem.slug}
                  initial={prefersReduced ? { opacity: 0 } : { y: '100%' }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { y: '100%' }}
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  drag={prefersReduced ? false : 'y'}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.45 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 110 || info.velocity.y > 450) {
                      setSheetItem(null);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-[85vh] bg-[#FDFBF7] rounded-t-3xl shadow-2xl border-t border-[#EAE0D0] flex flex-col overflow-hidden"
                >
                  {/* Drag Handle & Close */}
                  <div className="flex items-center justify-between px-5 pt-3 pb-2 shrink-0 border-b border-[#EAE0D0]/60">
                    <div className="w-10" />
                    <div
                      aria-hidden="true"
                      className="w-12 h-1.5 rounded-full bg-[#D8CFC2]"
                    />
                    <button
                      type="button"
                      onClick={() => setSheetItem(null)}
                      aria-label="Close item details"
                      className="w-10 h-10 rounded-full bg-[#F7F1E5] flex items-center justify-center text-[#1F1A18]"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Scrollable Sheet Body */}
                  <div className="flex-1 overflow-y-auto px-5 py-4">
                    <ItemDetailContent
                      item={sheetItem}
                      isSheet
                      onSelectRelated={(rel) => setSheetItem(rel)}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </ItemSheetContext.Provider>
  );
}

