'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/site';
import { bestsellerItems, menuCategories } from '../data/menu';
import MarqueeStrip from '../components/MarqueeStrip';
import MenuCard from '../components/MenuCard';
import {
  Section,
  Reveal,
  CountUp,
  SectionDivider,
  SquiggleSvg,
  ChiliSvg,
  GolgappaSvg,
  MOTION_EASE,
} from '../components/MotionPrimitives';

const HERO_WORDS = ['Crispy', 'Puris.', 'Bold', 'Chaats.', 'Café', 'Nights.'];

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const floatY = useTransform(heroScroll, [0, 1], [0, 70]);

  const whatsappOrderUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to place an order.`
  );
  const cateringWhatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to inquire about Live Chaat Counters & Outdoor Catering.`
  );

  return (
    <>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] sm:min-h-[92vh] flex items-end sm:items-center pt-40 pb-20 sm:py-28 overflow-hidden bg-[#1F1A18] text-white"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/food/generated/banner_panipuri.jpg"
            alt="Crispy Pani Puri served with 5 flavored RO mineral waters at Mr Mrs Panipuriwala & Chathouse"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A18] via-[#1F1A18]/60 to-black/35 sm:bg-gradient-to-r sm:from-[#1F1A18]/90 sm:via-[#1F1A18]/55 sm:to-transparent" />
        </div>

        {isDesktop && !prefersReduced && (
          <motion.div
            style={{ y: floatY }}
            aria-hidden="true"
            className="hidden lg:flex absolute right-14 bottom-24 z-10 items-center gap-3 pointer-events-none"
          >
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
              <GolgappaSvg className="w-11 h-11 text-[#F59E0B]" />
            </div>
          </motion.div>
        )}

        {/* Rotating Stamp Badge */}
        <div
          aria-label={siteConfig.badgeText}
          className="absolute top-20 right-4 sm:top-28 sm:right-10 z-20 pointer-events-none"
        >
          <div className="relative w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full animate-spin-slow text-[#F59E0B]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="stampCircle"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-current text-[10.5px] font-bold uppercase tracking-[2.4px]">
                <textPath href="#stampCircle">
                  FRESH DAILY • 100% VEG •
                </textPath>
              </text>
            </svg>
            <span className="absolute w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#C4161C] text-white flex items-center justify-center font-display font-extrabold text-xs shadow-md">
              VEG
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: MOTION_EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-[#F59E0B] mb-5"
            >
              <Sparkles size={14} />
              <span>Chittorgarh&apos;s Street Food &amp; Café House</span>
            </motion.div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.04] mb-5">
              {HERO_WORDS.map((word, idx) => (
                <span
                  key={word + idx}
                  className="inline-block overflow-hidden mr-3 align-bottom"
                >
                  <motion.span
                    initial={
                      prefersReduced ? false : { y: '100%', opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.52,
                      delay: prefersReduced ? 0 : 0.08 + idx * 0.065,
                      ease: MOTION_EASE,
                    }}
                    className={`inline-block ${idx >= 4 ? 'text-[#F59E0B]' : 'text-white'
                      }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed mb-8"
            >
              Handcrafted Pani Puri with 5 RO mineral waters, Royal Dahi Chaats,
              morning Jodhpur Kachoris, and artisan cold coffees — served fresh
              daily at Fawwara Chowk.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: MOTION_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-base shadow-xl shadow-[#C4161C]/30 transition-all active:scale-[0.97] btn-shine"
              >
                <MessageCircle size={19} />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/30 text-white font-bold text-base transition-all active:scale-[0.97]"
              >
                <span>Explore Menu</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE STRIP */}
      <MarqueeStrip />

      {/* 3. BESTSELLERS PREVIEW */}
      <Section variant="cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C4161C] mb-2">
                <ChiliSvg className="w-5 h-5 text-[#C4161C]" />
                <span>Most Loved in Chittorgarh</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#1F1A18]">
                Best Selling Delicacies
              </h2>
              <SquiggleSvg className="w-32 h-3 text-[#F59E0B] mt-2" />
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C4161C] hover:text-[#9E1116] min-h-[44px]"
            >
              <span>View Full Menu</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {bestsellerItems.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={Math.min(idx * 0.08, 0.32)}
                className="shrink-0 sm:shrink"
              >
                <MenuCard item={item} variant="bestseller" />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <div className="bg-[#FDFBF7]">
        <SectionDivider fill="#F7F1E5" variant="wave" />
      </div>

      {/* 4. CATEGORIES PREVIEW */}
      <Section variant="warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
                Browse By Craving
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#1F1A18]">
                Explore Categories
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#1F1A18] hover:bg-[#C4161C] text-white text-sm font-bold transition-colors w-fit"
            >
              <span>All Dishes</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {menuCategories.map((cat, idx) => (
              <Reveal key={cat.id} delay={Math.min(idx * 0.05, 0.25)}>
                <Link
                  href={`/menu/${cat.slug}`}
                  className="group relative block rounded-3xl overflow-hidden bg-white border border-[#EAE0D0] shadow-xs hover:shadow-lg transition-all p-3 min-h-[44px]"
                >
                  <div className="relative w-full h-32 sm:h-40 rounded-2xl overflow-hidden bg-[#F7F1E5] mb-3">
                    <Image
                      src={cat.image}
                      alt={cat.label}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-1">
                    <span className="font-display font-bold text-sm sm:text-base text-[#1F1A18] group-hover:text-[#C4161C] transition-colors">
                      {cat.label}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-[#C4161C] shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <div className="bg-[#F7F1E5]">
        <SectionDivider fill="#C4161C" variant="torn" />
      </div>

      {/* 5. EVENTS TEASER (BOLD RED BLOCK) */}
      <Section variant="red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-[#F59E0B] text-xs font-extrabold uppercase tracking-wider">
                Weddings • Birthdays • Corporate Events
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] text-white">
                Live Chaat Counters &amp; Outdoor Catering
              </h2>
              <p className="text-base sm:text-lg text-white/90 max-w-xl leading-relaxed">
                Bring the buzz of Fawwara Chowk to your celebration with live
                Gol Gappe stations (5 RO waters), Dahi Tokri bars, and mocktails.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={cateringWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-full bg-[#FDFBF7] hover:bg-[#F59E0B] text-[#1F1A18] font-extrabold text-base shadow-xl transition-all active:scale-[0.97] btn-shine"
                >
                  <MessageCircle size={19} />
                  <span>Book Catering</span>
                </a>
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors"
                >
                  <span>See Packages</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {siteConfig.cateringStats.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={idx * 0.08}
                  className="rounded-3xl bg-black/20 backdrop-blur-sm border border-white/15 p-5 sm:p-6"
                >
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#F59E0B] mb-1">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-white/90">
                    {stat.label}
                  </p>
                  {stat.isTodo && (
                    <span className="inline-block mt-1.5 text-[10px] font-bold uppercase tracking-wider text-white/60">
                      TODO: Verify stat
                    </span>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="bg-[#C4161C]">
        <SectionDivider fill="#FDFBF7" variant="wave" />
      </div>

      {/* 6. VISIT TEASER */}
      <Section variant="cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="rounded-[2rem] bg-white border border-[#EAE0D0] shadow-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
                  Visit Us in Chittorgarh
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#1F1A18]">
                  Drop By For Fresh Chaat &amp; Coffee
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F7F1E5] text-[#C4161C] flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#1F1A18]">
                      Address
                    </h3>
                    <p className="text-sm text-[#5E544F] mt-0.5 leading-relaxed">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F7F1E5] text-[#C4161C] flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#1F1A18]">
                      Opening Hours
                    </h3>
                    <p className="text-sm text-[#5E544F] mt-0.5">
                      {siteConfig.hours.morning}
                    </p>
                    <p className="text-sm text-[#5E544F]">
                      {siteConfig.hours.evening}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-base shadow-md transition-all active:scale-[0.97] btn-shine"
              >
                <MessageCircle size={18} />
                <span>Order on WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.primaryPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-full bg-[#1F1A18] hover:bg-[#382F2B] text-white font-bold text-sm transition-colors"
                >
                  <Phone size={16} />
                  <span>Call</span>
                </a>
                <Link
                  href="/visit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-full bg-[#F7F1E5] hover:bg-[#EAE0D0] text-[#1F1A18] border border-[#EAE0D0] font-bold text-sm transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
