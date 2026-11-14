'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, MessageCircle, Filter, ArrowUpDown, Sparkles, Check, ChevronRight, X } from 'lucide-react';
import HaldiramHeader from '../../components/HaldiramHeader';
import HaldiramFooter from '../../components/HaldiramFooter';
import FloatingWidgets from '../../components/FloatingWidgets';
import MobileFoodDetailModal from '../../components/MobileFoodDetailModal';
import { allMenuItems, restaurantInfo, mainCategories } from '../../data/restaurantData';

function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('cat') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('default'); // 'default', 'price-low', 'price-high'
  const [selectedFoodItem, setSelectedFoodItem] = useState(null);

  const handleCardClick = (item) => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setSelectedFoodItem(item);
    }
  };

  const categories = [
    { id: 'all', name: 'All Categories' },
    ...mainCategories.map((c) => ({ id: c.id, name: c.name })),
  ];

  // Sync state when URL params change (e.g. from header search bar on laptop, drawer links, or home icons)
  React.useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('cat');
    if (q) {
      setSearchQuery(q);
      setSelectedCategory('all');
    } else if (cat) {
      setSelectedCategory(cat);
      setSearchQuery('');
    } else {
      setSelectedCategory('all');
      setSearchQuery('');
    }
  }, [searchParams]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setSearchQuery('');
    router.replace(catId === 'all' ? '/menu' : `/menu?cat=${catId}`, { scroll: false });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let result = allMenuItems.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        (item.categoryName && item.categoryName.toLowerCase().includes(q)) ||
        (item.tag && item.tag.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#FFFDFB] text-[#1F2937] flex flex-col font-sans">
      <HaldiramHeader />

      {/* Breadcrumb strip */}
      <div className="bg-[#FAF7F2] border-b border-[#E5DFD7] py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs text-[#6B7280]">
          <Link href="/" className="hover:text-[#C4161C]">Home</Link>
          <ChevronRight size={13} />
          <span className="font-semibold text-[#1F2937]">Store Menu Catalog</span>
          {selectedCategory !== 'all' && (
            <>
              <ChevronRight size={13} />
              <span className="text-[#C4161C] font-semibold">
                {categories.find((c) => c.id === selectedCategory)?.name}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full">
        
        {/* Title & Stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#ECE7DE]">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2937]">
              {selectedCategory === 'all'
                ? 'All Fresh Delicacies'
                : categories.find((c) => c.id === selectedCategory)?.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
              Showing {filteredItems.length} fresh vegetarian preparations • Pure RO water & fresh dairy
            </p>
          </div>

          {/* Search, Category & Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                placeholder="Search this menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-8 py-2 rounded-full bg-[#FAF7F2] border border-[#E5DFD7] text-xs text-[#1F2937] outline-none focus:border-[#C4161C] w-48 sm:w-60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#1F2937] transition-colors"
                  aria-label="Clear Search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category Select (Mobile & Tablet - Replaces horizontal scroll) */}
            <div className="lg:hidden flex items-center gap-1.5 bg-[#FAF7F2] border border-[#E5DFD7] rounded-full px-3 py-1.5 text-xs">
              <Filter size={13} className="text-[#C4161C] shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => handleSelectCategory(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#1F2937] outline-none cursor-pointer max-w-[140px] xs:max-w-[180px] truncate"
                aria-label="Filter by Category"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-1.5 bg-[#FAF7F2] border border-[#E5DFD7] rounded-full px-3 py-1.5 text-xs">
              <ArrowUpDown size={13} className="text-[#6B7280] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-[#1F2937] outline-none cursor-pointer"
              >
                <option value="default">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2-Column Layout: Sidebar Categories + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Category Filter Sidebar (Desktop) */}
          <div className="lg:col-span-3 bg-[#FAF7F2] p-5 rounded-2xl border border-[#ECE7DE] hidden lg:block sticky top-36">
            <h3 className="font-bold text-xs uppercase tracking-wider text-[#730B10] mb-4 pb-2 border-b border-[#E5DFD7] flex items-center justify-between">
              <span>Categories</span>
              <Filter size={14} />
            </h3>
            <ul className="space-y-1 text-xs font-medium">
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => handleSelectCategory(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                      selectedCategory === c.id
                        ? 'bg-[#C4161C] text-white font-bold shadow-sm'
                        : 'text-[#4A403A] hover:bg-white hover:text-[#C4161C]'
                    }`}
                  >
                    <span>{c.name}</span>
                    {selectedCategory === c.id && <Check size={14} />}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t border-[#E5DFD7] text-xs text-[#6B7280] space-y-2">
              <p className="font-semibold text-[#1F2937]">Need Party Catering?</p>
              <p className="text-[11px]">We provide live counters for weddings, kitty parties & birthdays.</p>
              <Link href="/catering" className="text-[#C4161C] font-bold block hover:underline">
                View Catering Stalls →
              </Link>
            </div>
          </div>

          {/* Active Category Filter Tag (Mobile / Tablet - No Horizontal Scroll) */}
          {selectedCategory !== 'all' && (
            <div className="lg:hidden col-span-1 -mt-4 mb-2 flex items-center justify-between bg-[#FFF1E8] border border-[#FDD5C2] rounded-xl px-3.5 py-2 text-xs">
              <div className="flex items-center gap-1.5 text-[#C4161C] font-bold">
                <Filter size={13} />
                <span>{categories.find((c) => c.id === selectedCategory)?.name}</span>
                <span className="text-[10px] bg-[#C4161C] text-white px-1.5 py-0.2 rounded-full">
                  {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="text-[#730B10] hover:text-[#C4161C] text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <span>Clear</span>
                <X size={13} />
              </button>
            </div>
          )}

          {/* Product Cards Grid (9 Cols on Desktop) */}
          <div className="lg:col-span-9">
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleCardClick(item)}
                    className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-[#ECE7DE] hover:border-[#C4161C] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-xs cursor-pointer sm:cursor-default"
                  >
                    <div>
                      {/* Product Image */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF7F2]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />

                        {/* Haldiram Style Veg Square */}
                        <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm p-0.5 sm:p-1 rounded border border-[#22c55e] shadow-xs">
                          <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#22c55e]" />
                        </div>

                        {/* Tag */}
                        {item.tag && (
                          <div className="absolute top-2 right-2 px-1.5 sm:px-2 py-0.5 rounded-full bg-[#C4161C] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wide shadow-xs">
                            {item.tag}
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#9CA3AF] font-bold truncate">
                              {item.categoryName}
                            </span>
                            <span className="hidden sm:inline-block text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded border border-[#E5DFD7] text-[#6B7280] bg-[#FAF7F2]">
                              Fresh Daily
                            </span>
                          </div>

                          <h3 className="font-serif font-bold text-xs sm:text-base text-[#1F2937] group-hover:text-[#C4161C] transition-colors leading-snug mb-1 line-clamp-1">
                            {item.name}
                          </h3>

                          <p className="hidden sm:block text-xs text-[#6B7280] line-clamp-2 leading-relaxed mb-2.5 font-light">
                            {item.desc}
                          </p>
                        </div>

                        <div className="pt-1.5 sm:pt-2 border-t border-[#F3EDE2] flex items-center justify-between mb-2 sm:mb-3">
                          <div>
                            <span className="hidden sm:block text-[9px] text-[#9CA3AF] font-medium leading-none mb-0.5">Daily Price</span>
                            <span className="font-serif text-sm sm:text-lg font-black text-[#C4161C]">
                              ₹{item.price}/-
                            </span>
                          </div>
                          <span className="text-[9px] sm:text-[11px] text-[#15803D] font-bold bg-[#DCFCE7] px-1.5 py-0.5 rounded">
                            100% Veg
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp Action Button (NO CART) */}
                    <div className="p-2 sm:p-4 pt-0">
                      <a
                        href={`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(
                          `Hello Mr Mrs Panipuriwala! I would like to order: *${item.name}* (₹${item.price}/-).`
                        )}`}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1.5 sm:py-2.5 px-2 rounded-lg sm:rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-colors shadow-xs hover:shadow-md"
                      >
                        <MessageCircle size={13} className="shrink-0" />
                        <span className="truncate">Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-[#FAF7F2] rounded-2xl border border-[#E5DFD7]">
                <p className="text-sm font-bold text-[#1F2937]">No items found matching your filters</p>
                <p className="text-xs text-[#6B7280] mt-1 mb-4">Try clearing your search query or selecting All Categories.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2 rounded-full bg-[#C4161C] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      <FloatingWidgets />
      <HaldiramFooter />

      {/* Mobile Food Detail Bottom Sheet Modal */}
      <MobileFoodDetailModal
        item={selectedFoodItem}
        onClose={() => setSelectedFoodItem(null)}
      />
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Store Menu...</div>}>
      <MenuContent />
    </Suspense>
  );
}

