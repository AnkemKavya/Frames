import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, MessageCircle, ArrowRight, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useOrderBag } from '../context/OrderBagContext';
import { useToast } from '../context/ToastContext';
import { generateWhatsAppOrderLink } from '../config/whatsapp';
import type { Product } from '../types';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();

  const handleMoveToOrderBag = (item: Product) => {
    addItem({
      productId: item.id,
      productName: item.name,
      category: item.categoryLabel,
      thumbnail: item.images[0],
      size: item.sizes?.[0]?.name,
      frame: item.frames?.[0]?.name,
      paperFinish: item.finishes?.[0]?.name,
      unitPrice: item.startingPrice,
      quantity: 1,
      customizerRoute: item.customizerRoute
    });
    removeFromWishlist(item.id);
    showToast(`Moved "${item.name}" to your Order Bag!`, 'success');
    openBag();
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E7DFC6] pb-6 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
            <Heart className="w-4 h-4 fill-current" /> Saved Prints & Keepsakes
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
            Your Wishlist
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7268] mt-1">
            Saved on your device with no login required. Move any item to your Order Bag or send straight to WhatsApp.
          </p>
        </div>

        {wishlist.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-xs font-semibold text-[#8C827A] hover:text-[#C85A32] transition-colors self-start sm:self-auto cursor-pointer"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {/* Empty State */}
      {wishlist.length === 0 ? (
        <div className="text-center py-20 px-4 bg-white rounded-3xl border border-[#E7DFC6] max-w-xl mx-auto space-y-5 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center mx-auto shadow-inner">
            <Heart className="w-8 h-8 stroke-1" />
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
            Save the things you love.
          </h2>

          <p className="text-xs sm:text-sm text-[#7A7268] max-w-sm mx-auto leading-relaxed">
            Keep your favorite prints here and come back whenever you're ready.
          </p>

          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1E1C1A] hover:bg-[#33302C] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => {
            const whatsAppUrl = generateWhatsAppOrderLink({
              productName: item.name,
              category: item.categoryLabel,
              estimatedPrice: item.startingPrice,
            });

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 border border-[#E7DFC6] shadow-sm hover:shadow-float transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-[#F3EDE2] mb-4">
                    <Link to={`/product/${item.id}`} className="block w-full h-full">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#7A7268] hover:text-[#C85A32] backdrop-blur-md flex items-center justify-center shadow-sm transition-transform active:scale-90 cursor-pointer"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-xs">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <Link to={`/product/${item.id}`} className="block hover:text-[#C85A32] transition-colors">
                    <h3 className="font-serif text-lg font-bold text-[#1E1C1A] line-clamp-1">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#7A7268] line-clamp-2 mt-1">
                    {item.subtitle}
                  </p>
                  <p className="font-serif text-lg font-black text-[#1E1C1A] mt-2">
                    From ₹{item.startingPrice}
                  </p>
                </div>

                {/* Actions: Move to Bag | Customize/Open | Order on WhatsApp */}
                <div className="pt-4 mt-4 border-t border-[#F1ECE1] space-y-2">
                  <button
                    onClick={() => handleMoveToOrderBag(item)}
                    className="w-full py-2.5 px-3 rounded-xl text-center text-xs font-bold bg-[#1E1C1A] hover:bg-[#33302C] text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#D9822B]" />
                    <span>Move to Order Bag</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={item.customizerRoute || `/product/${item.id}`}
                      className="py-2.5 px-3 rounded-xl text-center text-xs font-semibold bg-[#FAF7F2] hover:bg-[#EAE4D7] text-[#1E1C1A] border border-[#E7DFC6] transition-colors"
                    >
                      Customize
                    </Link>

                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl text-center text-xs font-semibold bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
