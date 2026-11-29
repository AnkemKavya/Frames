import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Upload,
  Check,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Sliders,
  Share2,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { useOrderBag } from '../context/OrderBagContext';
import { useToast } from '../context/ToastContext';
import { generateWhatsAppOrderLink } from '../config/whatsapp';
import { uploadCustomerImage, type UploadedImageResult } from '../services/imageUpload';
import confetti from 'canvas-confetti';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem, openBag } = useOrderBag();
  const { showToast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Customization state
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedFrame, setSelectedFrame] = useState(product.frames ? product.frames[0] : null);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes ? product.finishes[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  // Customer Image Upload state
  const [uploadedRecord, setUploadedRecord] = useState<UploadedImageResult | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const res = await uploadCustomerImage(file);
      setUploadedRecord(res);
      showToast('Photo uploaded & preview URL ready!', 'success');
    } catch {
      showToast('Could not process that image file. Try JPG or PNG.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Pricing calculations
  const sizeCost = selectedSize?.priceModifier || 0;
  const frameCost = selectedFrame?.priceModifier || 0;
  const finishCost = selectedFinish?.priceModifier || 0;
  const unitPrice = product.startingPrice + sizeCost + frameCost + finishCost;
  const totalPrice = unitPrice * quantity;

  const handleAddToOrderBag = () => {
    confetti({ particleCount: 30, spread: 45, origin: { y: 0.85 } });
    addItem({
      productId: product.id,
      productName: product.name,
      category: product.categoryLabel,
      thumbnail: uploadedRecord?.localDataUrl || product.images[0],
      uploadedImageUrl: uploadedRecord?.imageUrl,
      uploadedImageId: uploadedRecord?.imageId,
      previewUrl: uploadedRecord?.previewUrl,
      size: selectedSize?.name,
      frame: selectedFrame?.name,
      paperFinish: selectedFinish?.name,
      additionalNotes: notes,
      unitPrice,
      quantity,
      customizerRoute: product.customizerRoute
    });
    showToast(`Added ${product.name} to Order Bag!`, 'success');
    openBag();
  };

  const handleDirectWhatsAppOrder = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    const link = generateWhatsAppOrderLink({
      productName: product.name,
      category: product.categoryLabel,
      size: selectedSize?.name,
      frame: selectedFrame?.name,
      paperFinish: selectedFinish?.name,
      quantity,
      estimatedPrice: totalPrice,
      additionalNotes: notes,
      hasUploadedPhoto: !!uploadedRecord,
      previewUrl: uploadedRecord?.previewUrl
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleWishlistToggle = () => {
    const added = toggleWishlist(product);
    if (added) {
      showToast(`Saved "${product.name}" to wishlist ♡`, 'wishlist');
    } else {
      showToast('Removed from wishlist', 'info');
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard!', 'info');
  };

  // Determine frame border simulation class when uploaded
  const getPreviewBorderClass = () => {
    const fName = selectedFrame?.name.toLowerCase() || '';
    if (fName.includes('walnut')) return 'border-10 border-[#4A3525]';
    if (fName.includes('oak')) return 'border-10 border-[#C5A880]';
    if (fName.includes('black')) return 'border-10 border-[#1E1C1A]';
    if (fName.includes('white') && !fName.includes('no frame')) return 'border-10 border-[#FAF7F2]';
    return 'border-4 border-white';
  };

  return (
    <div className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 pb-28 sm:pb-12">
      
      {/* Back button & Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A7268] hover:text-[#1E1C1A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to catalog</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-full hover:bg-[#EFE9DD] text-[#7A7268] hover:text-[#1E1C1A] transition-colors cursor-pointer"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleWishlistToggle}
            className="p-2 rounded-full hover:bg-[#EFE9DD] text-[#7A7268] hover:text-[#C85A32] transition-colors cursor-pointer"
            title="Wishlist"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#C85A32] text-[#C85A32]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* LEFT COLUMN: Product-First Tactile Visual Area (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-[#EBE4D6] border border-[#E7DFC6] shadow-frame aspect-4/5 sm:aspect-square flex items-center justify-center p-6 sm:p-10 perspective-1200">
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

            {/* Interactive Swipeable / Drag-to-Tilt Product Preview */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (!uploadedRecord && product.images.length > 1) {
                  if (info.offset.x < -50) {
                    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
                  } else if (info.offset.x > 50) {
                    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
                  }
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative z-10 w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
            >
              {uploadedRecord ? (
                <motion.div
                  initial={{ scale: 0.9, rotate: -2 }}
                  animate={{ scale: 1, rotate: 1 }}
                  className={`relative max-w-xs sm:max-w-sm w-full bg-white p-3 sm:p-4 shadow-2xl rounded-lg ${getPreviewBorderClass()}`}
                >
                  <div className="aspect-3/4 rounded-xs overflow-hidden bg-black/10 relative">
                    <img
                      src={uploadedRecord.localDataUrl}
                      alt="Your Uploaded Photo Preview"
                      className="w-full h-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />
                  </div>
                  <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-[#7A7268]">
                    <span>YOUR PHOTO PREVIEW</span>
                    <span>{selectedSize?.name.split(' ')[0]}</span>
                  </div>
                </motion.div>
              ) : (
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={product.images[activeImageIndex] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  {product.images.length > 1 && (
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-medium">
                      Swipe photo ({activeImageIndex + 1}/{product.images.length})
                    </span>
                  )}
                </div>
              )}
            </motion.div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none z-20">
              {product.bestSeller && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1E1C1A] text-white backdrop-blur-md">
                  ★ Bestseller
                </span>
              )}
            </div>

            {uploadedRecord && (
              <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
                <a
                  href={uploadedRecord.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold bg-[#1E1C1A] text-white px-3 py-1.5 rounded-full shadow-md flex items-center gap-1"
                >
                  <span>Preview URL</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  onClick={() => setUploadedRecord(null)}
                  className="text-[11px] font-semibold bg-white/95 px-3 py-1.5 rounded-full shadow-md text-[#1E1C1A] hover:bg-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* Thumbnail Strip + Direct Upload Slot */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveImageIndex(idx);
                  setUploadedRecord(null);
                }}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                  activeImageIndex === idx && !uploadedRecord
                    ? 'border-[#C85A32] scale-105'
                    : 'border-[#E7DFC6] opacity-75 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}

            <label className="w-24 h-20 rounded-2xl border-2 border-dashed border-[#C85A32] bg-[#FAF7F2] flex flex-col items-center justify-center cursor-pointer text-[#C85A32] hover:bg-[#F3EDE2] transition-colors shrink-0">
              <Upload className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-1 text-center px-1">
                {isUploading ? 'Uploading...' : 'Your Photo'}
              </span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* Full 3D Customizer Link */}
          {product.customizerRoute && (
            <div className="p-4 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#1E1C1A]">Want Full Studio 3D Preview Controls?</p>
                <p className="text-xs text-[#7A7268]">Open our interactive customizer to test room wall shades, angles & filters.</p>
              </div>
              <Link
                to={product.customizerRoute}
                className="px-4 py-2.5 rounded-xl bg-[#1E1C1A] text-white text-xs font-semibold hover:bg-[#383431] transition-colors shrink-0 flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Studio Tool</span>
              </Link>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Customization Controls & Actions (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E7DFC6] shadow-sm space-y-6">
          
          <div>
            <div className="flex items-center justify-between text-xs text-[#8C827A] mb-1">
              <span className="uppercase tracking-widest font-bold">{product.categoryLabel}</span>
              <span className="text-[#536B5C] font-semibold bg-[#536B5C]/10 px-2 py-0.5 rounded-full">
                ★ {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
              {product.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#7A7268] mt-1.5 leading-relaxed">
              {product.subtitle}
            </p>
          </div>

          {/* Price display */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-[#F1ECE1]">
            <span className="font-serif text-3xl font-black text-[#1E1C1A]">
              ₹{totalPrice}
            </span>
            <span className="text-xs text-[#8C827A]">
              {quantity > 1 ? `(₹${unitPrice} each)` : 'Studio calibrated pigment print'}
            </span>
          </div>

          {/* Photo Upload Prompt Banner */}
          <label className="block p-3.5 rounded-2xl border-2 border-dashed border-[#D5C2A3] bg-[#FAF7F2] hover:bg-[#F4EEE2] transition-colors cursor-pointer">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#C85A32]/10 text-[#C85A32] flex items-center justify-center shrink-0">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1E1C1A]">
                    {uploadedRecord ? `Photo Uploaded (${uploadedRecord.fileName})` : 'Upload Photo for Live Preview'}
                  </p>
                  <p className="text-[11px] text-[#7A7268]">
                    {uploadedRecord
                      ? `Preview link attached automatically to order`
                      : 'JPG, PNG or HEIC • Preview updates immediately'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#C85A32] shrink-0">
                {uploadedRecord ? 'Change' : 'Choose'}
              </span>
            </div>
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>

          {/* Size Options */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
                1. Select Size
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSize(s)}
                    className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left cursor-pointer ${
                      selectedSize?.id === s.id
                        ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                        : 'border-[#E7DFC6] text-[#1E1C1A]'
                    }`}
                  >
                    <p className="font-bold">{s.name}</p>
                    {s.priceModifier && s.priceModifier !== 0 ? (
                      <p className="text-[10px] text-[#7A7268]">
                        {s.priceModifier > 0 ? `+₹${s.priceModifier}` : `-₹${Math.abs(s.priceModifier)}`}
                      </p>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Frame Options */}
          {product.frames && product.frames.length > 0 && (
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
                2. Frame / Border
              </label>
              <div className="grid grid-cols-1 gap-2">
                {product.frames.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFrame(f)}
                    className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all flex items-center justify-between cursor-pointer ${
                      selectedFrame?.id === f.id
                        ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                        : 'border-[#E7DFC6] text-[#1E1C1A]'
                    }`}
                  >
                    <span>{f.name}</span>
                    <span className="text-[10px] font-bold text-[#7A7268]">
                      {f.priceModifier === 0 ? 'Included' : `+₹${f.priceModifier}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Finish Options */}
          {product.finishes && product.finishes.length > 0 && (
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-2">
                3. Paper Finish / Texture
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.finishes.map((fn) => (
                  <button
                    key={fn.id}
                    onClick={() => setSelectedFinish(fn)}
                    className={`p-2.5 rounded-2xl text-xs font-semibold border-2 transition-all text-left cursor-pointer ${
                      selectedFinish?.id === fn.id
                        ? 'border-[#C85A32] bg-[#FAF7F2] text-[#C85A32]'
                        : 'border-[#E7DFC6] text-[#1E1C1A]'
                    }`}
                  >
                    <p className="font-bold">{fn.name}</p>
                    {fn.priceModifier && fn.priceModifier > 0 ? (
                      <p className="text-[10px] text-[#7A7268]">+₹{fn.priceModifier}</p>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A7268]">
              4. Quantity
            </span>
            <div className="flex items-center gap-3 border border-[#E7DFC6] rounded-xl px-3 py-1 bg-[#FAF7F2]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-lg font-bold text-[#7A7268] hover:text-[#1E1C1A] cursor-pointer"
              >
                -
              </button>
              <span className="text-sm font-bold w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-lg font-bold text-[#7A7268] hover:text-[#1E1C1A] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Custom Notes */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7268] block mb-1.5">
              Special Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Keep original sunset warmth, add caption..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl border border-[#E7DFC6] focus:border-[#C85A32] focus:outline-none bg-[#FAF7F2]"
            />
          </div>

          {/* Actions: Add to Order Bag | Direct WhatsApp Order | Wishlist */}
          <div className="pt-4 border-t border-[#F1ECE1] space-y-2.5">
            <button
              onClick={handleAddToOrderBag}
              className="w-full py-4 px-6 rounded-2xl bg-[#1E1C1A] hover:bg-[#33302C] text-white font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-[#D9822B]" />
              <span>Add to Order Bag — ₹{totalPrice}</span>
            </button>

            <button
              onClick={handleDirectWhatsAppOrder}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Order Directly on WhatsApp</span>
            </button>

            <button
              onClick={handleWishlistToggle}
              className="w-full py-3 px-6 rounded-2xl bg-[#FAF7F2] hover:bg-[#EAE4D7] text-[#1E1C1A] font-semibold text-xs border border-[#E7DFC6] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C85A32] text-[#C85A32]' : ''}`} />
              <span>{isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
            </button>
          </div>

          {/* Guarantee Badges */}
          <div className="pt-4 border-t border-[#F1ECE1] grid grid-cols-3 gap-2 text-center text-[10px] text-[#7A7268]">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#536B5C]" />
              <span>100yr Archival</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-[#C85A32]" />
              <span>Ships in 48h</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Pay on WhatsApp</span>
            </div>
          </div>

        </div>
      </div>

      {/* Long Description & Features */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7DFC6] space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#1E1C1A]">
          About this memory print
        </h2>
        <p className="text-sm text-[#524C44] leading-relaxed max-w-3xl">
          {product.longDescription}
        </p>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7268] mb-3">
            Craftsmanship Specifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-[#1E1C1A] font-medium">
                <Check className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Mobile Action Bar (Always accessible above mobile nav) */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E8E1D3] p-3 shadow-xl flex items-center justify-between gap-2">
        <div>
          <span className="text-[10px] text-[#7A7268] block">Total</span>
          <span className="font-bold text-base text-[#1E1C1A]">₹{totalPrice}</span>
        </div>
        <button
          onClick={handleAddToOrderBag}
          className="flex-1 py-3 px-3 rounded-full bg-[#1E1C1A] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#D9822B]" />
          <span>Add to Bag</span>
        </button>
        <button
          onClick={handleDirectWhatsAppOrder}
          className="py-3 px-4 rounded-full bg-[#25D366] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-current" />
          <span>WhatsApp</span>
        </button>
      </div>

    </div>
  );
};
