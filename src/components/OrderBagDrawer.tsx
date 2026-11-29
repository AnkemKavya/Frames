import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  X,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ExternalLink,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useOrderBag } from '../context/OrderBagContext';
import { generateWhatsAppBagOrderLink } from '../config/whatsapp';
import confetti from 'canvas-confetti';

export const OrderBagDrawer: React.FC = () => {
  const {
    items,
    isBagOpen,
    closeBag,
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

  const handleSendWhatsAppOrder = () => {
    if (items.length === 0) return;
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.8 } });
    const link = generateWhatsAppBagOrderLink({
      items,
      customerName,
      specialNotes: orderNotes,
      estimatedTotal: subtotal
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBag}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Panel (Bottom sheet feel on mobile radius, side sheet on desktop) */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl border-l border-[#E7DFC6]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#E7DFC6] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#1E1C1A] text-white flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-black text-[#1E1C1A] leading-tight">
                    Order Bag
                  </h2>
                  <p className="text-[11px] text-[#7A7268]">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'} prepared for WhatsApp
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearBag}
                    className="text-[11px] font-semibold text-[#8C827A] hover:text-[#C85A32] px-2 py-1"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={closeBag}
                  aria-label="Close Order Bag"
                  className="p-2 rounded-full bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#E7DFC6] flex items-center justify-center text-[#C85A32] shadow-xs">
                    <ShoppingBag className="w-7 h-7 stroke-1.5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-bold text-[#1E1C1A]">
                      Your Order Bag is Empty
                    </h3>
                    <p className="text-xs text-[#7A7268] max-w-xs leading-relaxed">
                      Add multiple customized posters, retro prints, sticker sheets, or frames here, then send everything in one single WhatsApp order.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2 w-full max-w-xs">
                    <Link
                      to="/custom"
                      onClick={closeBag}
                      className="flex-1 py-3 px-4 rounded-full bg-[#1E1C1A] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D9822B]" />
                      <span>Customize Print</span>
                    </Link>
                    <Link
                      to="/shop"
                      onClick={closeBag}
                      className="flex-1 py-3 px-4 rounded-full bg-white border border-[#E7DFC6] text-[#1E1C1A] text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <span>Browse Shop</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Bag Items List */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-3.5 border border-[#E7DFC6] shadow-xs flex gap-3.5"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#F3EDE2] shrink-0 border border-[#EAE3D5]">
                          <img
                            src={item.thumbnail || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=300&q=80'}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                          {(item.uploadedImageUrl || item.previewUrl) && (
                            <span className="absolute bottom-1 left-1 right-1 text-[8px] font-bold bg-[#1E1C1A]/85 text-white text-center py-0.5 rounded">
                              Photo Ready
                            </span>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif font-bold text-sm text-[#1E1C1A] line-clamp-1">
                                {item.productName}
                              </h4>
                              <button
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.productName}`}
                                className="text-[#8C827A] hover:text-[#C85A32] p-0.5 transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="mt-1 space-y-0.5 text-[11px] text-[#7A7268]">
                              {item.size && <p className="truncate">Size: {item.size}</p>}
                              {item.frame && <p className="truncate">Frame: {item.frame}</p>}
                              {item.paperFinish && <p className="truncate">Finish: {item.paperFinish}</p>}
                              {item.splitPanels && <p>Panels: {item.splitPanels}</p>}
                              {item.caption && <p className="italic truncate">"{item.caption}"</p>}
                              {item.previewUrl && (
                                <a
                                  href={item.previewUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[#C85A32] font-semibold hover:underline"
                                >
                                  <span>View Preview Link</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          {/* Quantity & Price Row */}
                          <div className="pt-2.5 mt-2 border-t border-[#F4EFE6] flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 bg-[#FAF7F2] border border-[#E7DFC6] rounded-full px-2 py-0.5">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="w-5 h-5 flex items-center justify-center text-[#1E1C1A] hover:text-[#C85A32]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold min-w-[16px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="w-5 h-5 flex items-center justify-center text-[#1E1C1A] hover:text-[#C85A32]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-serif font-black text-sm text-[#1E1C1A]">
                              ₹{item.unitPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Customer Name & Special Notes for WhatsApp */}
                  <div className="bg-white rounded-2xl p-4 border border-[#E7DFC6] space-y-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#7A7268] block mb-1">
                        Your Name (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ananya"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DFC6] text-xs focus:border-[#C85A32] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#7A7268] block mb-1">
                        Delivery City or Gift Note (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mumbai • Birthday gift wrap please!"
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DFC6] text-xs focus:border-[#C85A32] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="p-4 sm:p-5 bg-white border-t border-[#E7DFC6] space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-[#7A7268] block">Estimated Total</span>
                    <span className="text-[10px] text-[#536B5C] font-semibold">
                      Pay via UPI / link confirmed in WhatsApp
                    </span>
                  </div>
                  <span className="font-serif text-2xl font-black text-[#1E1C1A]">
                    ₹{subtotal}
                  </span>
                </div>

                <button
                  onClick={handleSendWhatsAppOrder}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-sm shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Order Everything on WhatsApp</span>
                </button>

                <Link
                  to="/order-bag"
                  onClick={closeBag}
                  className="block text-center text-[11px] font-semibold text-[#7A7268] hover:text-[#1E1C1A] transition-colors"
                >
                  Open Full Order Bag View →
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
