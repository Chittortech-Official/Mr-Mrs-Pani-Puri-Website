'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import Image from 'next/image';

export const MOTION_EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable Section wrapper with consistent spacing and theme surface variants.
 */
export function Section({
  id,
  variant = 'cream',
  className = '',
  children,
}) {
  const surfaces = {
    cream: 'bg-[#FDFBF7] text-[#1F1A18] paper-grain',
    warm: 'bg-[#F7F1E5] text-[#1F1A18] paper-grain',
    red: 'bg-[#C4161C] text-white',
    dark: 'bg-[#1F1A18] text-[#FDFBF7]',
  };

  return (
    <section
      id={id}
      className={`relative py-14 sm:py-20 md:py-24 overflow-x-clip ${surfaces[variant] || surfaces.cream} ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * Scroll-triggered fade-up reveal that plays once per element and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
  as = 'div',
}) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReduced) {
    return (
      <Component
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.25, delay }}
        className={`reveal-item ${className}`}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: MOTION_EASE }}
      className={`reveal-item ${className}`}
    >
      {children}
    </Component>
  );
}

/**
 * Animated count-up number that runs once when entering the viewport.
 */
export function CountUp({ target, suffix = '', duration = 1200 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let startTime = null;
    let rafId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? count : target}
      {suffix}
    </span>
  );
}

/**
 * Alternating wavy / torn-paper SVG section divider.
 */
export function SectionDivider({ fill = '#FDFBF7', flip = false, variant = 'wave' }) {
  if (variant === 'torn') {
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
          flip ? 'rotate-180' : ''
        }`}
      >
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-7 block"
        >
          <path
            d="M0,40 L0,18 L45,26 L92,10 L140,24 L198,12 L255,28 L310,14 L375,25 L430,9 L492,26 L555,15 L615,27 L675,11 L738,24 L795,14 L858,28 L920,12 L980,25 L1045,10 L1105,24 L1158,15 L1200,22 L1200,40 Z"
            fill={fill}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      }`}
    >
      <svg
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="w-full h-6 sm:h-9 block"
      >
        <path
          d="M0,24 C240,54 420,-6 680,24 C900,48 1060,6 1200,24 L1200,48 L0,48 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Hand-drawn street-food SVG accents used sparingly.
 */
export function SquiggleSvg({ className = 'w-28 h-3 text-[#F59E0B]' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 14"
      fill="none"
      className={className}
    >
      <path
        d="M2 9.5C18 3.5 34 12.5 52 6.5C70 0.5 88 12.5 106 6.5C120 1.8 130 7.5 138 5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChiliSvg({ className = 'w-7 h-7 text-[#C4161C]' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={className}>
      <path
        d="M25 6C26 3.5 28.5 2.5 31 3"
        stroke="#15803D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 7C27 9 28 15 24.5 21.5C21 28 14 31.5 7 31C11 26.5 15 21.5 16.5 15.5C17.8 10.5 20.5 6.5 24 7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GolgappaSvg({ className = 'w-9 h-9 text-[#E5A93B]' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className={className}>
      <circle cx="20" cy="21" r="14" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.2" />
      <path d="M13 17C16 14 23 14 27 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="23" r="1.5" fill="#C4161C" />
      <circle cx="23" cy="22" r="1.5" fill="#15803D" />
      <circle cx="20" cy="26" r="1.3" fill="#C4161C" />
    </svg>
  );
}

/**
 * Short 1.1s brand intro loader, skipped on repeat visits via sessionStorage
 * and skipped when prefers-reduced-motion is enabled.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    try {
      const seen = sessionStorage.getItem('mrmrs_intro_seen');
      if (!seen) {
        setVisible(true);
        sessionStorage.setItem('mrmrs_intro_seen', '1');
        const timer = setTimeout(() => setVisible(false), 1150);
        return () => clearTimeout(timer);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="fixed inset-0 z-[100] bg-[#FDFBF7] flex flex-col items-center justify-center gap-4 px-6 pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: MOTION_EASE }}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md border border-[#EAE0D0] bg-white">
              <Image
                src="/logo.png"
                alt="Mr Mrs Panipuriwala"
                width={64}
                height={64}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <p className="font-display font-bold text-lg text-[#1F1A18] tracking-tight">
              Mr Mrs Panipuriwala
            </p>
          </motion.div>
          <div className="w-40 h-1.5 rounded-full bg-[#EAE0D0] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.95, ease: MOTION_EASE }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-[#C4161C] to-[#F59E0B] rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Desktop-only custom cursor that expands with "Order" text over menu cards.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced]);

  if (!enabled || pos.x < 0) return null;

  const isOrder = label === 'order';

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
      className={`fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center rounded-full transition-all duration-150 ease-out ${
        isOrder
          ? 'w-16 h-16 bg-[#C4161C] text-white shadow-lg scale-100 opacity-95'
          : 'w-3.5 h-3.5 bg-[#C4161C]/60 scale-100 opacity-70'
      }`}
    >
      {isOrder && (
        <span className="text-[11px] font-bold uppercase tracking-wider">
          Order
        </span>
      )}
    </div>
  );
}

