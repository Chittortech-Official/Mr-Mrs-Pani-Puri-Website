import React from 'react';
import GallerySection from '../../components/GallerySection';
import { Section, Reveal } from '../../components/MotionPrimitives';

export default function GalleryPage() {
  return (
    <Section variant="cream" className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
            Visual Cravings
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#1F1A18] mb-3">
            Fresh From Our Counter
          </h1>
          <p className="text-sm sm:text-base text-[#5E544F]">
            Tap any photo to open the full-screen lightbox.
          </p>
        </Reveal>

        <GallerySection />
      </div>
    </Section>
  );
}

