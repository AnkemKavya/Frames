import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ExternalLink,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useOrderBag } from '../context/OrderBagContext';
import { generateWhatsAppBagOrderLink } from '../config/whatsapp';
import confetti from 'canvas-confetti';

export const OrderBagPage: React.FC = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    clearBag,
    totalCount,
    subtotal,
    customerName,
    setCustomerName,
    orderNotes,
    setOrderNotes
  } = useOrderBag();

  const handleOrderAll = () => {
    if (items.length === 0) return;
    confetti({ particleCount: 55, spread: 65, origin: { y: 0.8 } });
    const url = generateWhatsAppBagOrderLink({
      items,
      customerName,
      specialNotes: orderNotes,
      estimatedTotal: subtotal
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E7DFC6] pb-6 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#C85A32] flex items-center gap-1.5 mb-2">
            <ShoppingBag className="w-4 h-4" /> WhatsApp Order Builder
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#1E1C1A]">
            Your Order Bag
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7268] mt-1">
            Collect multiple custom prints, review your photo previews, and send everything in one WhatsApp message. No account or card checkout required.
          </p>
        </div>

        {items.length > 0 && (
          <button
            onClick={clearBag}
            className="text-xs font-semibold text-[#8C827A] hover:text-[#C85A32] transition-colors self-start sm:self-auto"
          >
            Clear Order Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 px-4 bg-white rounded-3xl border border-[#E7DFC6] max-w-xl mx-auto space-y-5 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center mx-auto shadow-inner">
            <ShoppingBag className="w-8 h-8 stroke-1" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
            Nothing in your bag yet.
          </h2>
          <p className="text-xs sm:text-sm text-[#7A7268] max-w-sm mx-auto leading-relaxed">
            Customize a split poster, sticker sheet, retro print set, pocket photos, or framed artwork — add as many items as you like and order together via WhatsApp.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/custom"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1E1C1A] text-white font-bold text-xs shadow-md"
            >
              <Sparkles className="w-4 h-4 text-[#D9822B]" />
              <span>Open Customizer Studio</span>
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FAF7F2] border border-[#E7DFC6] text-[#1E1C1A] font-bold text-xs"
            >
              <span>Browse Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Item Cards */}
          <div className="lg:col-span-7 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E7DFC6] shadow-xs flex gap-4"
              >
                <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden bg-[#F3EDE2] shrink-0 border border-[#EAE3D5]">
                  <img
                    src={item.thumbnail || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80'}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#8C827A]">
                          {item.category}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#1E1C1A]">
                          {item.productName}
                        </h3>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 rounded-full hover:bg-[#FAF7F2] text-[#8C827A] hover:text-[#C85A32]"
                        aria-label={`Remove ${item.productName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-[#5C4533]">
                      {item.size && (
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E7DFC6]">
                          {item.size}
                        </span>
                      )}
                      {item.frame && (
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E7DFC6]">
                          {item.frame}
                        </span>
                      )}
                      {item.paperFinish && (
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E7DFC6]">
                          {item.paperFinish}
                        </span>
                      )}
                      {item.splitPanels && (
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E7DFC6]">
                          {item.splitPanels} Panels
                        </span>
                      )}
                    </div>

                    {item.caption && (
                      <p className="text-xs italic text-[#7A7268] mt-1.5">
                        Caption: "{item.caption}" {item.dateStamp ? `• ${item.dateStamp}` : ''}
                      </p>
                    )}

                    {item.previewUrl && (
                      <a
                        href={item.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:underline mt-1.5"
                      >
                        <span>Inspect Uploaded Image Preview</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#F4EFE6] flex items-center justify-between">
                    <div className="inline-flex items-center gap-3 bg-[#FAF7F2] border border-[#E7DFC6] rounded-full px-3 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-[#1E1C1A] hover:text-[#C85A32]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-[#1E1C1A] hover:text-[#C85A32]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-serif text-lg font-black text-[#1E1C1A]">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Summary & Send on WhatsApp */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-5 sticky top-24">
            <h2 className="font-serif text-2xl font-bold text-[#1E1C1A]">
              WhatsApp Order Summary
            </h2>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter your name for the studio order"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFC6] text-xs focus:border-[#C85A32] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
                  Special Instructions / Delivery City
                </label>
                <textarea
                  rows={2}
                  placeholder="Any color preferences, crop notes, gift messages..."
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFC6] text-xs focus:border-[#C85A32] focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#F1ECE1] space-y-2 text-xs">
              <div className="flex justify-between text-[#7A7268]">
                <span>Total Items</span>
                <span className="font-bold text-[#1E1C1A]">{totalCount} pcs</span>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-bold text-[#1E1C1A]">Estimated Total</span>
                <span className="font-serif text-3xl font-black text-[#1E1C1A]">
                  ₹{subtotal}
                </span>
              </div>
            </div>

            <button
              onClick={handleOrderAll}
              className="w-full py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Order Everything on WhatsApp</span>
            </button>

            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E7DFC6] space-y-1.5 text-[11px] text-[#6E665C]">
              <p className="font-bold text-[#1E1C1A] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                Payment happens smoothly inside WhatsApp
              </p>
              <p>
                Our studio team checks your uploaded image links, sends final mockup proofs, confirms shipping, and shares UPI / payment instructions right in chat.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
