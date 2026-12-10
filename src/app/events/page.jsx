'use client';

import React from 'react';
import { MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/site';
import { cateringPackages } from '../../data/restaurantData';
import { Section, Reveal, CountUp } from '../../components/MotionPrimitives';

export default function EventsPage() {
  const cateringUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to book Live Chaat Counters / Outdoor Catering.`
  );

  return (
    <>
      <Section variant="red" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-[#F59E0B] text-xs font-extrabold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Weddings • Birthdays • Corporate Events</span>
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] text-white">
              Live Chaat Counters &amp; Outdoor Catering
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-xl leading-relaxed">
              Elevate your celebrations across Chittorgarh with uniformed
              chefs, 5 RO mineral water Gol Gappe stations, Dahi Tokri Chaat
              bars, and artisan mocktails.
            </p>
            <div className="pt-2">
              <a
                href={cateringUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-full bg-[#FDFBF7] hover:bg-[#F59E0B] text-[#1F1A18] font-extrabold text-base shadow-xl transition-all active:scale-[0.97] btn-shine"
              >
                <MessageCircle size={19} />
                <span>Book Event on WhatsApp</span>
              </a>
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
      </Section>

      <Section variant="cream" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
              Catering Packages
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1F1A18]">
              Tailored For Every Gathering
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cateringPackages.map((pkg, idx) => (
              <Reveal
                key={pkg.title}
                delay={idx * 0.08}
                className="bg-white rounded-3xl border border-[#EAE0D0] shadow-sm p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#F7F1E5] text-[#C4161C] text-xs font-extrabold uppercase">
                      {pkg.badge}
                    </span>
                    <span className="text-xs font-bold text-[#5E544F]">
                      {pkg.guests}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#1F1A18]">
                    {pkg.title}
                  </h3>
                  <p className="text-sm text-[#5E544F]">{pkg.tagline}</p>
                  <ul className="space-y-2.5 pt-2">
                    {pkg.includes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[#1F1A18]"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#15803D] shrink-0 mt-0.5"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hi ${siteConfig.name}! I'd like a quote for: *${pkg.title}* (${pkg.guests}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-sm transition-colors btn-shine"
                >
                  <MessageCircle size={16} />
                  <span>Request Quote on WhatsApp</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

