'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, Phone, MapPin, Heart, ChevronDown } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/site';
import { menuCategories } from '../data/menu';

function InstagramIcon({ size = 17, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'Full Menu', href: '/menu' },
  { label: 'Events & Catering', href: '/events' },
  { label: 'Photo Gallery', href: '/gallery' },
  { label: 'Our Story', href: '/story' },
  { label: 'Visit Us', href: '/visit' },
];

export default function Footer() {
  const [openCol, setOpenCol] = useState(null);
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to know more.`
  );

  const toggleCol = (key) => {
    setOpenCol((prev) => (prev === key ? null : key));
  };

  return (
    <div className="relative">
      {/* Subtle Wavy Top Edge in Cream-to-Charcoal Transition */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none bg-[#FDFBF7] pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 1200 48"
          preserveAspectRatio="none"
          className="w-full h-7 sm:h-10 block"
        >
          <path
            d="M0,22 C260,52 460,-4 720,24 C940,46 1080,10 1200,24 L1200,48 L0,48 Z"
            fill="#1F1A18"
          />
        </svg>
      </div>

      <footer className="bg-[#1F1A18] text-[#FDFBF7] pt-10 pb-28 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Large Wordmark / Logo at Top */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white border border-white/15 shrink-0">
                <Image
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                  {siteConfig.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#F59E0B] font-semibold">
                  {siteConfig.tagline} • {siteConfig.city}
                </p>
              </div>
            </Link>

            {/* Contact Row: WhatsApp, Call, Google Maps */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${siteConfig.primaryPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone size={15} className="text-[#F59E0B]" />
                <span>Call</span>
              </a>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MapPin size={15} className="text-[#F59E0B]" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* 4 Columns on Desktop, Accordion on Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-8 py-8 border-b border-white/10">
            {/* Col 1: Menu Links */}
            <div className="border-b border-white/10 md:border-none">
              <button
                type="button"
                onClick={() => toggleCol('menu')}
                aria-expanded={openCol === 'menu'}
                className="w-full md:pointer-events-none flex items-center justify-between py-3 md:py-0 md:mb-4 min-h-[44px] md:min-h-0 text-left"
              >
                <span className="font-display font-bold text-sm uppercase tracking-wider text-[#F59E0B]">
                  Menu
                </span>
                <ChevronDown
                  size={18}
                  className={`md:hidden text-white/60 transition-transform ${
                    openCol === 'menu' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <ul
                className={`space-y-1.5 pb-4 md:pb-0 text-sm ${
                  openCol === 'menu' ? 'block' : 'hidden md:block'
                }`}
              >
                {menuCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/menu/${cat.slug}`}
                      className="text-white/80 hover:text-white py-1 inline-block transition-colors"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2: Explore Pages */}
            <div className="border-b border-white/10 md:border-none">
              <button
                type="button"
                onClick={() => toggleCol('explore')}
                aria-expanded={openCol === 'explore'}
                className="w-full md:pointer-events-none flex items-center justify-between py-3 md:py-0 md:mb-4 min-h-[44px] md:min-h-0 text-left"
              >
                <span className="font-display font-bold text-sm uppercase tracking-wider text-[#F59E0B]">
                  Explore
                </span>
                <ChevronDown
                  size={18}
                  className={`md:hidden text-white/60 transition-transform ${
                    openCol === 'explore' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <ul
                className={`space-y-1.5 pb-4 md:pb-0 text-sm ${
                  openCol === 'explore' ? 'block' : 'hidden md:block'
                }`}
              >
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white py-1 inline-block transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Visit Us */}
            <div className="border-b border-white/10 md:border-none">
              <button
                type="button"
                onClick={() => toggleCol('visit')}
                aria-expanded={openCol === 'visit'}
                className="w-full md:pointer-events-none flex items-center justify-between py-3 md:py-0 md:mb-4 min-h-[44px] md:min-h-0 text-left"
              >
                <span className="font-display font-bold text-sm uppercase tracking-wider text-[#F59E0B]">
                  Visit Us
                </span>
                <ChevronDown
                  size={18}
                  className={`md:hidden text-white/60 transition-transform ${
                    openCol === 'visit' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`space-y-2 pb-4 md:pb-0 text-sm text-white/80 leading-relaxed ${
                  openCol === 'visit' ? 'block' : 'hidden md:block'
                }`}
              >
                <p>{siteConfig.address}</p>
                <p className="text-xs text-white/60">{siteConfig.hours.morning}</p>
                <p className="text-xs text-white/60">{siteConfig.hours.evening}</p>
                <p className="text-xs font-semibold text-[#F59E0B]">
                  {siteConfig.primaryPhone}
                </p>
              </div>
            </div>

            {/* Col 4: Follow Us */}
            <div>
              <button
                type="button"
                onClick={() => toggleCol('follow')}
                aria-expanded={openCol === 'follow'}
                className="w-full md:pointer-events-none flex items-center justify-between py-3 md:py-0 md:mb-4 min-h-[44px] md:min-h-0 text-left"
              >
                <span className="font-display font-bold text-sm uppercase tracking-wider text-[#F59E0B]">
                  Follow Us
                </span>
                <ChevronDown
                  size={18}
                  className={`md:hidden text-white/60 transition-transform ${
                    openCol === 'follow' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`space-y-3 pb-4 md:pb-0 text-sm ${
                  openCol === 'follow' ? 'block' : 'hidden md:block'
                }`}
              >
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 hover:text-white min-h-[44px]"
                >
                  <InstagramIcon size={17} className="text-[#F59E0B]" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
                <p className="text-xs text-white/60 leading-relaxed">
                  100% Pure Vegetarian Kitchen • RO Purified Mineral Water.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Line */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <p className="inline-flex items-center gap-1.5 font-medium text-white/85">
              <span>Made with</span>
              <Heart size={13} className="text-[#C4161C] fill-[#C4161C]" />
              <span>in Chittorgarh</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
