import type { OrderBagItem } from '../types';

/**
 * WhatsApp Business Configuration
 * Centralized business phone number and messaging utility.
 * Single source of truth for all WhatsApp ordering interactions.
 */

export const WHATSAPP_CONFIG = {
  phoneNumber: '919876543210', // Single place to update business WhatsApp number
  displayPhoneNumber: '+91 98765 43210',
  businessName: 'FRAMES Studio',
  supportHours: 'Mon - Sun: 9:00 AM - 10:00 PM IST',
  email: 'hello@framesstudio.com',
  instagram: '@frames.prints',
  tagline: 'Turn your memories into something you can hold.'
};

export interface WhatsAppOrderDetails {
  productName: string;
  category?: string;
  size?: string;
  frame?: string;
  paperFinish?: string;
  finish?: string;
  quantity?: number | string;
  splitPanels?: number | string;
  stickerStyle?: string;
  caption?: string;
  dateStamp?: string;
  layout?: string;
  additionalNotes?: string;
  notes?: string;
  estimatedPrice?: string | number;
  hasUploadedPhoto?: boolean;
  previewUrl?: string;
  uploadedImageUrls?: string[];
  customerName?: string;
}

export interface WhatsAppBagOrderPayload {
  items: OrderBagItem[];
  customerName?: string;
  specialNotes?: string;
  estimatedTotal: number;
}

/**
 * Generates an official pre-filled WhatsApp order link for a single item OR a full Order Bag.
 */
export function generateWhatsAppOrderLink(
  details: WhatsAppOrderDetails,
  customMessage?: string
): string {
  const number = WHATSAPP_CONFIG.phoneNumber;

  if (customMessage) {
    return `https://wa.me/${number}?text=${encodeURIComponent(customMessage)}`;
  }

  const lines: string[] = [];

  lines.push(`Hello ${WHATSAPP_CONFIG.businessName}! I would like to order:`);
  if (details.customerName && details.customerName.trim() !== '') {
    lines.push(`👤 *Customer Name:* ${details.customerName.trim()}`);
  }
  lines.push('');
  lines.push(`🖼️ *Product:* ${details.productName}`);

  if (details.category) {
    lines.push(`📂 *Category:* ${details.category}`);
  }
  if (details.splitPanels) {
    lines.push(`🧩 *Panels:* ${details.splitPanels}`);
  }
  if (details.size) {
    lines.push(`📐 *Size:* ${details.size}`);
  }
  if (details.frame) {
    lines.push(`🪵 *Frame / Border:* ${details.frame}`);
  }
  const finish = details.paperFinish || details.finish;
  if (finish) {
    lines.push(`✨ *Finish / Paper:* ${finish}`);
  }
  if (details.stickerStyle) {
    lines.push(`🏷️ *Sticker Style:* ${details.stickerStyle}`);
  }
  if (details.layout) {
    lines.push(`🎴 *Layout:* ${details.layout}`);
  }
  if (details.caption) {
    lines.push(`✍️ *Caption:* "${details.caption}"`);
  }
  if (details.dateStamp) {
    lines.push(`📅 *Date Stamp:* ${details.dateStamp}`);
  }

  lines.push(`🔢 *Quantity:* ${details.quantity || 1}`);

  if (details.estimatedPrice) {
    lines.push(`💰 *Estimated Total:* ₹${details.estimatedPrice}`);
  }

  const notes = details.additionalNotes || details.notes;
  if (notes && notes.trim() !== '') {
    lines.push(`📝 *Special Notes:* ${notes.trim()}`);
  }

  lines.push('');
  if (details.uploadedImageUrls && details.uploadedImageUrls.length > 0) {
    lines.push(`📸 *Preview / Uploaded Image Links:*`);
    details.uploadedImageUrls.forEach((url, idx) => {
      lines.push(`   ${idx + 1}. ${url}`);
    });
  } else if (details.previewUrl) {
    lines.push(`📸 *Preview / Uploaded Image:*`);
    lines.push(details.previewUrl);
  } else if (details.hasUploadedPhoto) {
    lines.push(`📸 *Photo:* Uploaded in studio tool — I will attach the file in this chat if needed.`);
  } else {
    lines.push(`📸 *Photo:* I will send the high-resolution photo(s) here in this chat.`);
  }

  lines.push('');
  lines.push(`Please confirm the order and share payment details (UPI/link). Thank you!`);

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Generates one structured WhatsApp message containing ALL customized products in the customer's Order Bag.
 */
export function generateWhatsAppBagOrderLink(order: WhatsAppBagOrderPayload): string {
  const number = WHATSAPP_CONFIG.phoneNumber;
  const lines: string[] = [];

  lines.push(`Hello ${WHATSAPP_CONFIG.businessName}! I want to order from my Order Bag:`);
  if (order.customerName && order.customerName.trim() !== '') {
    lines.push(`👤 *Customer:* ${order.customerName.trim()}`);
  }
  lines.push(`🛍️ *Total Items:* ${order.items.reduce((sum, item) => sum + item.quantity, 0)}`);
  lines.push('──────────────────────');

  order.items.forEach((item, index) => {
    lines.push('');
    lines.push(`*${index + 1}. ${item.productName}* × ${item.quantity} — ₹${item.unitPrice * item.quantity}`);
    if (item.size) lines.push(`   • Size: ${item.size}`);
    if (item.frame) lines.push(`   • Frame/Border: ${item.frame}`);
    if (item.paperFinish) lines.push(`   • Finish: ${item.paperFinish}`);
    if (item.splitPanels) lines.push(`   • Panels: ${item.splitPanels}`);
    if (item.stickerStyle) lines.push(`   • Style: ${item.stickerStyle}`);
    if (item.layout) lines.push(`   • Layout: ${item.layout}`);
    if (item.caption) lines.push(`   • Caption: "${item.caption}"`);
    if (item.dateStamp) lines.push(`   • Date: ${item.dateStamp}`);
    if (item.additionalNotes) lines.push(`   • Notes: ${item.additionalNotes}`);
    if (item.uploadedImageUrls && item.uploadedImageUrls.length > 0) {
      lines.push(`   • Uploaded Images:`);
      item.uploadedImageUrls.forEach((u, ui) => lines.push(`     [${ui + 1}] ${u}`));
    } else if (item.previewUrl || item.uploadedImageUrl) {
      lines.push(`   • Preview/Image: ${item.previewUrl || item.uploadedImageUrl}`);
    } else {
      lines.push(`   • Photo: Will send in WhatsApp chat`);
    }
  });

  lines.push('');
  lines.push('──────────────────────');
  lines.push(`💰 *Estimated Order Total:* ₹${order.estimatedTotal}`);

  if (order.specialNotes && order.specialNotes.trim() !== '') {
    lines.push(`📝 *Order Notes:* ${order.specialNotes.trim()}`);
  }

  lines.push('');
  lines.push(`Please confirm availability, total amount, and share payment / UPI details. Thank you!`);

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Generates a direct WhatsApp inquiry link for custom studio assistance or consultation.
 */
export function generateWhatsAppInquiryLink(topic?: string): string {
  const number = WHATSAPP_CONFIG.phoneNumber;
  const text = topic
    ? `Hi ${WHATSAPP_CONFIG.businessName}! I need help with: ${topic}`
    : `Hi ${WHATSAPP_CONFIG.businessName}! I'd like to turn my memories into physical prints. Can you help me?`;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
