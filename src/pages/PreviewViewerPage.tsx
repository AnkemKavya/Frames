import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, Download, MessageCircle, Image as ImageIcon } from 'lucide-react';
import { getUploadedImage, type UploadedImageResult } from '../services/imageUpload';
import { generateWhatsAppInquiryLink } from '../config/whatsapp';

export const PreviewViewerPage: React.FC = () => {
  const { imageId } = useParams<{ imageId: string }>();
  const [record, setRecord] = useState<UploadedImageResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!imageId) {
        if (active) setLoading(false);
        return;
      }
      const data = await getUploadedImage(imageId);
      if (active) {
        setRecord(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [imageId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-3">
        <div className="w-10 h-10 border-3 border-[#E7DFC6] border-t-[#C85A32] rounded-full animate-spin" />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8C827A]">
          Loading Studio Image Preview...
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A7268] hover:text-[#1E1C1A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Studio</span>
        </Link>
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#C85A32] flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Specimen #{imageId}
        </span>
      </div>

      {!record ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7DFC6] text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] text-[#C85A32] flex items-center justify-center mx-auto">
            <ImageIcon className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1C1A]">
            Local Studio Preview Session
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7268] max-w-md mx-auto leading-relaxed">
            This upload reference (<strong>{imageId}</strong>) was stored in the customer's local device session. Please share the original image file directly inside WhatsApp chat with our studio team so we print at maximum crispness.
          </p>
          <div className="pt-2">
            <a
              href={generateWhatsAppInquiryLink(`Sharing photo for studio reference #${imageId}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Send Photo in WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E7DFC6] shadow-frame space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1ECE1] pb-4">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-black text-[#1E1C1A]">
                Customer Photo Specimen
              </h1>
              <p className="text-xs text-[#7A7268] mt-1 font-mono">
                {record.fileName} • {record.width} × {record.height}px • Provider: {record.storageProvider}
              </p>
            </div>

            <a
              href={record.localDataUrl}
              download={record.fileName || `${record.imageId}.jpg`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE2D2] text-[#1E1C1A] text-xs font-bold border border-[#E7DFC6]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download High-Res Copy</span>
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden bg-[#EBE5D8] p-4 sm:p-8 flex items-center justify-center">
            <img
              src={record.localDataUrl}
              alt={record.fileName}
              className="max-h-[65vh] w-auto rounded-lg shadow-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
