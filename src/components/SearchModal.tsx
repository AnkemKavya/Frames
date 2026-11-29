import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COLLECTIONS } from '../data/collections';
import { generateWhatsAppOrderLink } from '../config/whatsapp';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          setQuery('');
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const trimmed = query.trim().toLowerCase();

  const filteredProducts = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  const filteredCategories = trimmed
    ? CATEGORIES.filter(
        (c) =>
          c.title.toLowerCase().includes(trimmed) ||
          c.subtitle.toLowerCase().includes(trimmed)
      )
    : [];

  const filteredCollections = trimmed
    ? COLLECTIONS.filter(
        (col) =>
          col.title.toLowerCase().includes(trimmed) ||
          col.description.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E7DFC6] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-6 py-4 border-b border-[#E7DFC6] bg-white">
          <Search className="w-5 h-5 text-[#8C827A] mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search custom posters, stickers, retro prints, frames..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-[#1E1C1A] placeholder-[#9C9488] text-base md:text-lg focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-[#8C827A] hover:text-[#1E1C1A] mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={handleClose}
            className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-lg bg-[#F1ECE1] text-[#635D55] hover:bg-[#E5DEC9] transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Quick Categories when searching */}
          {filteredCategories.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#8C827A] mb-3">
                Categories
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {filteredCategories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      handleClose();
                      navigate(`/shop?category=${c.id}`);
                    }}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E7DFC6] hover:border-[#C85A32] text-left transition-colors group"
                  >
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors">
                        {c.title}
                      </p>
                      <p className="text-xs text-[#8C827A] truncate">Explore</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Collections when searching */}
          {filteredCollections.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#8C827A] mb-3">
                Collections
              </p>
              <div className="flex flex-wrap gap-2">
                {filteredCollections.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => {
                      handleClose();
                      navigate(`/shop?collection=${col.id}`);
                    }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E7DFC6] hover:bg-[#F1ECE1] text-xs font-medium text-[#1E1C1A] transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                    {col.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Products */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#8C827A]">
                {trimmed ? `Products (${filteredProducts.length})` : 'Popular Prints & Custom Items'}
              </p>
              {!trimmed && (
                <span className="text-xs text-[#C85A32] font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Trending Now
                </span>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-[#8C827A]">No prints found for "{query}".</p>
                <p className="text-xs text-[#B8AF9F] mt-1">
                  Need a custom size or style? Chat with us on WhatsApp.
                </p>
                <a
                  href={generateWhatsAppOrderLink({ productName: `Custom Inquiry: ${query}` })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#25D366] text-white rounded-full text-xs font-semibold hover:bg-[#1ebd59] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Ask on WhatsApp
                </a>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#E7DFC6] hover:border-[#D5CEBE] transition-all group"
                  >
                    <button
                      onClick={() => {
                        handleClose();
                        navigate(`/product/${product.id}`);
                      }}
                      className="flex items-center gap-3 text-left flex-1 mr-3"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm text-[#1E1C1A] group-hover:text-[#C85A32] transition-colors">
                            {product.name}
                          </h4>
                          {product.badges && product.badges[0] && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F1ECE1] text-[#7A5B3B]">
                              {product.badges[0]}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#8C827A] line-clamp-1 mt-0.5">
                          {product.subtitle}
                        </p>
                        <p className="text-xs font-bold text-[#1E1C1A] mt-1">
                          From ₹{product.startingPrice}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          handleClose();
                          navigate(product.customizerRoute || `/product/${product.id}`);
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#FAF7F2] hover:bg-[#EAE4D7] text-[#1E1C1A] transition-colors"
                      >
                        Customize
                      </button>
                      <a
                        href={generateWhatsAppOrderLink({
                          productName: product.name,
                          category: product.categoryLabel,
                          estimatedPrice: product.startingPrice
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-colors"
                        title="Order on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-[#F4EFE6] border-t border-[#E7DFC6] flex items-center justify-between text-xs text-[#8C827A]">
          <span>Tip: Press ESC to close</span>
          <button
            onClick={() => {
              handleClose();
              navigate('/shop');
            }}
            className="text-[#C85A32] font-semibold flex items-center gap-1 hover:underline"
          >
            Browse all products <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
