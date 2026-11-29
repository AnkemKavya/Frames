import React, { useState, useMemo } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/ProductCard';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { category: pathCategory } = useParams<{ category?: string }>();

  const [categoryOverride, setCategoryOverride] = useState<string | null>(null);
  const selectedCategory = categoryOverride ?? (pathCategory || searchParams.get('category') || 'all');
  const [selectedCollection, setSelectedCollection] = useState<string>(searchParams.get('collection') || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const handleCategoryChange = (catId: string) => {
    setCategoryOverride(catId);
    const newParams = new URLSearchParams(searchParams);
    if (catId === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', catId);
    }
    setSearchParams(newParams);
  };

  const handleCollectionChange = (colId: string) => {
    setSelectedCollection(colId);
    const newParams = new URLSearchParams(searchParams);
    if (colId === 'all') {
      newParams.delete('collection');
    } else {
      newParams.set('collection', colId);
    }
    setSearchParams(newParams);
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedCollection !== 'all' && !product.collections.includes(selectedCollection as never)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesCat = product.categoryLabel.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
      if (sortBy === 'price-desc') return b.startingPrice - a.startingPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
    });
  }, [selectedCategory, selectedCollection, searchQuery, sortBy]);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Editorial Catalog Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> Physical Memory Formats
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
          Shop Studio Prints
        </h1>
        <p className="text-xs sm:text-sm text-[#7A7268]">
          Posters, split panels, stickers, retro Polaroid prints, mini pocket photos, photobooth strips & solid wood frames. Customize any item or add multiple to your Order Bag.
        </p>
      </motion.div>

      {/* Animated Category Banner Highlight (when filtered to a specific category) */}
      <AnimatePresence mode="wait">
        {activeCategoryObj && (
          <motion.div
            key={activeCategoryObj.id}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E7DFC6] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={activeCategoryObj.image}
                alt={activeCategoryObj.title}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border border-[#E7DFC6] -rotate-2"
              />
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C85A32]">
                  {activeCategoryObj.tagline}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1C1A]">
                  {activeCategoryObj.title}
                </h2>
                <p className="text-xs text-[#7A7268] max-w-md mt-0.5">
                  {activeCategoryObj.description}
                </p>
              </div>
            </div>

            <Link
              to={activeCategoryObj.customizerRoute}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#1E1C1A] hover:bg-[#33302C] text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Open {activeCategoryObj.title} Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Search & Animated Category Switcher */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E7DFC6] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-[#8C827A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search posters, stickers, frames, pocket photos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 rounded-2xl bg-[#FAF7F2] text-xs sm:text-sm border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C827A] hover:text-[#1E1C1A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs font-semibold text-[#8C827A] whitespace-nowrap">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating')}
              className="px-3 py-2 rounded-xl bg-[#FAF7F2] text-xs font-semibold border border-[#E7DFC6] focus:outline-none text-[#1E1C1A] cursor-pointer"
            >
              <option value="featured">Featured & Bestsellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Animated Category Tabs with Framer Motion layoutId */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`relative px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'all' ? 'text-white' : 'text-[#6E665C] hover:text-[#1E1C1A] bg-[#FAF7F2]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.div
                layoutId="activeShopCategory"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-[#1E1C1A] rounded-full"
              />
            )}
            <span className="relative z-10">All ({PRODUCTS.length})</span>
          </button>

          {CATEGORIES.map((c) => {
            const active = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => handleCategoryChange(c.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#6E665C] hover:text-[#1E1C1A] bg-[#FAF7F2]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activeShopCategory"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#1E1C1A] rounded-full"
                  />
                )}
                <span className="relative z-10">{c.title}</span>
              </button>
            );
          })}
        </div>

        {/* Collections Filter Row */}
        <div className="pt-2 border-t border-[#F1ECE1] flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C827A] whitespace-nowrap mr-1">
            Mood:
          </span>
          <button
            onClick={() => handleCollectionChange('all')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCollection === 'all' ? 'text-[#C85A32] underline font-bold' : 'text-[#7A7268] hover:text-[#1E1C1A]'
            }`}
          >
            All Moods
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              onClick={() => handleCollectionChange(col.id)}
              className={`px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCollection === col.id ? 'text-[#C85A32] underline font-bold' : 'text-[#7A7268] hover:text-[#1E1C1A]'
              }`}
            >
              {col.title}
            </button>
          ))}
        </div>
      </div>

      {/* Product Results Status */}
      <div className="flex items-center justify-between text-xs text-[#8C827A] px-1">
        <span>Showing {filteredProducts.length} prints & custom products</span>
        {(selectedCategory !== 'all' || selectedCollection !== 'all' || searchQuery) && (
          <button
            onClick={() => {
              handleCategoryChange('all');
              setSelectedCollection('all');
              setSearchQuery('');
              setSearchParams({});
            }}
            className="text-[#C85A32] font-semibold hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Product Grid with Floating Motion Entrance */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-[#E7DFC6] p-8">
          <p className="font-serif text-2xl font-bold text-[#1E1C1A]">No prints found</p>
          <p className="text-sm text-[#7A7268] mt-1 max-w-md mx-auto">
            Try adjusting your search or filter. Need something completely custom? Open our customizers or chat via WhatsApp.
          </p>
          <button
            onClick={() => {
              handleCategoryChange('all');
              setSelectedCollection('all');
              setSearchQuery('');
              setSearchParams({});
            }}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#1E1C1A] text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-8 gap-x-5 pt-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
