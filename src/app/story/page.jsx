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
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Section, Reveal } from '../../components/MotionPrimitives';

export default function StoryPage() {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <Section variant="cream" className="pt-28 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <div
              ref={imgRef}
              className="relative rounded-[2.5rem_1.25rem_2.5rem_1.25rem] overflow-hidden border border-[#EAE0D0] shadow-xl bg-[#F7F1E5] h-80 sm:h-[460px]"
            >
              <motion.div
                style={
                  isDesktop && !prefersReduced
                    ? { y: parallaxY, scale: 1.08 }
                    : undefined
                }
                className="relative w-full h-full"
              >
                <Image
                  src={siteConfig.story.image}
                  alt="Mr Mrs Panipuriwala & Chathouse kitchen craft"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block">
              {siteConfig.story.eyebrow}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#1F1A18] leading-[1.08]">
              {siteConfig.story.heading}
            </h1>
            <div className="space-y-4 text-sm sm:text-base text-[#5E544F] leading-relaxed">
              {siteConfig.story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <blockquote className="border-l-4 border-[#F59E0B] pl-4 py-1 italic text-[#1F1A18] font-medium text-sm sm:text-base">
              &ldquo;{siteConfig.story.founderQuote}&rdquo;
              <footer className="not-italic text-xs font-bold text-[#C4161C] mt-1">
                — {siteConfig.story.founderName} (TODO: Verify)
              </footer>
            </blockquote>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-sm transition-colors btn-shine"
              >
                <span>Explore Our Menu</span>
                <ArrowRight size={16} />
              </Link>
              <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F7F1E5] text-[#15803D] text-xs font-bold">
                <ShieldCheck size={15} />
                <span>100% Pure Veg • RO Water</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

