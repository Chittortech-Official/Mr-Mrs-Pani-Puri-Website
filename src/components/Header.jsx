'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, MessageCircle, Phone, MapPin } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/site';
import { MOTION_EASE } from './MotionPrimitives';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Story', href: '/story' },
  { label: 'Visit', href: '/visit' },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile overlay automatically on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const solidHeader = !isHome || scrolled;
  const whatsappHeroUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to place an order.`
  );

  const isLinkActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          solidHeader
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-sm border-b border-[#EAE0D0] text-[#1F1A18]'
            : 'bg-gradient-to-b from-black/60 to-transparent text-white'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? 'h-16' : 'h-20'
          }`}
        >
          {/* Logo — rendered immediately with priority & fixed container (zero CLS) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 min-h-[44px] rounded-full pr-2 shrink-0"
          >
            <div
              className={`rounded-xl overflow-hidden border border-black/10 shadow-sm bg-white flex items-center justify-center shrink-0 transition-all duration-300 ${
                scrolled ? 'w-9 h-9' : 'w-10 h-10'
              }`}
            >
              {!logoError ? (
                <Image
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={40}
                  height={40}
                  priority
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display font-extrabold text-xs text-white">
                  MM
                </span>
              )}
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight block">
                {siteConfig.shortName}
              </span>
              <span
                className={`text-[11px] font-medium block ${
                  solidHeader ? 'text-[#5E544F]' : 'text-white/80'
                }`}
              >
                &amp; Chathouse • Chittorgarh
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with layoutId Active Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2.5 min-h-[44px] flex items-center text-sm font-semibold transition-colors ${
                    active
                      ? solidHeader
                        ? 'text-[#C4161C]'
                        : 'text-[#F59E0B]'
                      : solidHeader
                      ? 'text-[#1F1A18] hover:text-[#C4161C]'
                      : 'text-white/95 hover:text-[#F59E0B]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="headerActiveUnderline"
                      transition={
                        prefersReduced
                          ? { duration: 0.15 }
                          : { type: 'spring', stiffness: 450, damping: 34 }
                      }
                      className={`absolute left-0 right-0 bottom-1 h-0.5 rounded-full ${
                        solidHeader ? 'bg-[#C4161C]' : 'bg-[#F59E0B]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop WhatsApp CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.97] btn-shine"
            >
              <MessageCircle size={17} />
              <span>Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                solidHeader
                  ? 'bg-[#F7F1E5] text-[#1F1A18] hover:bg-[#EAE0D0]'
                  : 'bg-white/15 backdrop-blur-md text-white hover:bg-white/25'
              }`}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Overlay Menu (60ms link stagger, auto-closes on route change) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-overlay-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-3%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-3%' }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="fixed inset-0 z-[70] bg-[#1F1A18] text-[#FDFBF7] flex flex-col justify-between p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px]"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white">
                  <Image
                    src="/logo.png"
                    alt={siteConfig.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-display font-bold text-lg">
                  {siteConfig.shortName}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="my-6 flex flex-col gap-1">
              {navLinks.map((link, idx) => {
                const active = isLinkActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReduced ? 0 : 0.04 + idx * 0.06,
                      ease: MOTION_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`font-display text-3xl sm:text-4xl font-bold py-2.5 min-h-[48px] flex items-center justify-between border-b border-white/10 transition-colors ${
                        active ? 'text-[#F59E0B]' : 'hover:text-[#F59E0B]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-sm font-sans font-medium text-white/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.36, ease: MOTION_EASE }}
              className="space-y-3 pt-4"
            >
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full min-h-[48px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold flex items-center justify-center gap-2 text-base shadow-lg"
              >
                <MessageCircle size={18} />
                <span>Order on WhatsApp</span>
              </a>
              <div className="flex items-center justify-between text-xs text-white/70 pt-1">
                <a
                  href={`tel:${siteConfig.primaryPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-white"
                >
                  <Phone size={14} className="text-[#F59E0B]" />
                  <span>{siteConfig.primaryPhone}</span>
                </a>
                <Link
                  href="/visit"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-white"
                >
                  <MapPin size={14} className="text-[#F59E0B]" />
                  <span>Visit Store</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
