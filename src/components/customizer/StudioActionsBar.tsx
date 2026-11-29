import React from 'react';
import { MessageCircle, ShoppingBag, ExternalLink } from 'lucide-react';
import type { UploadedImageResult } from '../../services/imageUpload';

interface StudioActionsBarProps {
  totalPrice: number;
  badgeText?: string;
  uploadedResult?: UploadedImageResult | null;
  uploadedResults?: UploadedImageResult[];
  onAddToBag: () => void;
  onOrderWhatsApp: () => void;
}

export const StudioActionsBar: React.FC<StudioActionsBarProps> = ({
  totalPrice,
  badgeText = 'Studio Calibrated Proof',
  uploadedResult,
  uploadedResults,
  onAddToBag,
  onOrderWhatsApp
}) => {
  const activePreview = uploadedResult?.previewUrl || uploadedResults?.[0]?.previewUrl;

  return (
    <div className="pt-4 border-t border-[#F1ECE1] space-y-3">
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-xs text-[#7A7268] block">Estimated Total</span>
          <span className="font-serif text-2xl sm:text-3xl font-black text-[#1E1C1A]">
            ₹{totalPrice}
          </span>
        </div>
        <span className="text-xs text-[#536B5C] font-semibold bg-[#536B5C]/10 px-2.5 py-1 rounded-full">
          {badgeText}
        </span>
      </div>

      {activePreview && (
        <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E7DFC6] flex items-center justify-between gap-2 text-[11px]">
          <span className="text-[#5C4533] font-medium truncate">
            Preview URL Ready{uploadedResults && uploadedResults.length > 1 ? ` (${uploadedResults.length} photos)` : ''}
          </span>
          <a
            href={activePreview}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C85A32] font-bold inline-flex items-center gap-1 shrink-0 hover:underline"
          >
            <span>Inspect</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      <div className="space-y-2.5">
        <button
          onClick={onAddToBag}
          className="w-full py-4 px-6 rounded-2xl bg-[#1E1C1A] hover:bg-[#33302C] text-white font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5 text-[#D9822B]" />
          <span>Add to Order Bag — ₹{totalPrice}</span>
        </button>

        <button
          onClick={onOrderWhatsApp}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>Order Directly on WhatsApp</span>
        </button>
      </div>

      <p className="text-[11px] text-center text-[#8C827A]">
        Uploaded preview link & specs are automatically retained in your Order Bag and WhatsApp message.
      </p>
    </div>
  );
};
