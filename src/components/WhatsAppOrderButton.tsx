import React from 'react';
import { MessageCircle } from 'lucide-react';
import { generateWhatsAppOrderLink, type WhatsAppOrderDetails } from '../config/whatsapp';

interface WhatsAppOrderButtonProps {
  details: WhatsAppOrderDetails;
  label?: string;
  className?: string;
  iconClassName?: string;
  variant?: 'primary' | 'subtle' | 'pill' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  customMessage?: string;
}

export const WhatsAppOrderButton: React.FC<WhatsAppOrderButtonProps> = ({
  details,
  label = 'Order on WhatsApp',
  className = '',
  iconClassName = 'w-4 h-4',
  variant = 'primary',
  size = 'md',
  customMessage
}) => {
  const url = generateWhatsAppOrderLink(details, customMessage);

  const sizeClasses = {
    sm: 'py-2 px-3 text-xs',
    md: 'py-3 px-5 text-xs sm:text-sm',
    lg: 'py-4 px-7 text-sm sm:text-base font-bold'
  }[size];

  const variantClasses = {
    primary: 'bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-md active:scale-95',
    subtle: 'bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366] hover:text-white',
    pill: 'bg-[#25D366] hover:bg-[#1ebd59] text-white rounded-full shadow-lg active:scale-95',
    glow: 'bg-[#25D366] hover:bg-[#1ebd59] text-white rounded-full shadow-[0_0_25px_rgba(37,211,102,0.45)] hover:shadow-[0_0_35px_rgba(37,211,102,0.65)] active:scale-95 transition-shadow'
  }[variant];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-bold tracking-wide transition-all ${sizeClasses} ${variantClasses} ${className}`}
      aria-label={`${label} for ${details.productName}`}
    >
      <MessageCircle className={`${iconClassName} fill-current shrink-0`} />
      <span>{label}</span>
    </a>
  );
};
