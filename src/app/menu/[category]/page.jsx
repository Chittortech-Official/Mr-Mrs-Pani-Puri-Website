import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { menuCategories, menuItems } from '../../../data/menu';
import MenuCard from '../../../components/MenuCard';
import { Section } from '../../../components/MotionPrimitives';

export function generateStaticParams() {
  return menuCategories.map((cat) => ({ category: cat.slug }));
}

export default function CategoryMenuPage({ params }) {
  const category = menuCategories.find((c) => c.slug === params.category);
  if (!category) notFound();

  const items = menuItems.filter((item) => item.category === category.id);

  return (
    <Section variant="cream" className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#C4161C] hover:text-[#9E1116] min-h-[44px]"
          >
            <ArrowLeft size={16} />
            <span>Back to Full Menu</span>
          </Link>
        </div>

        <div className="max-w-2xl mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
            Category • {items.length} Items
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#1F1A18]">
            {category.label}
          </h1>
        </div>

        {/* Category Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {menuCategories.map((cat) => {
            const active = cat.slug === category.slug;
            return (
              <Link
                key={cat.id}
                href={`/menu/${cat.slug}`}
                className={`shrink-0 px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#C4161C] text-white shadow-sm'
                    : 'bg-[#F7F1E5] text-[#5E544F] hover:text-[#1F1A18]'
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} variant="compact" />
          ))}
        </div>
      </div>
    </Section>
  );
}

