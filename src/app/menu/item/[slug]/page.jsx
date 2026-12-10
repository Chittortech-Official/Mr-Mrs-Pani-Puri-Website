'use client';

import React from 'react';
import { useRouter, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getMenuItemBySlug } from '../../../../data/menu';
import ItemDetailContent from '../../../../components/ItemDetailContent';
import { Section } from '../../../../components/MotionPrimitives';

export default function ItemDetailPage({ params }) {
  const router = useRouter();
  const item = getMenuItemBySlug(params.slug);

  if (!item) {
    notFound();
  }

  return (
    <Section variant="cream" className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-[#F7F1E5] hover:bg-[#EAE0D0] text-sm font-bold text-[#1F1A18] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>

          <Link
            href={`/menu/${item.category}`}
            className="text-xs sm:text-sm font-bold text-[#C4161C] hover:underline py-2"
          >
            More in {item.categoryName} →
          </Link>
        </div>

        <ItemDetailContent item={item} />
      </div>
    </Section>
  );
}

