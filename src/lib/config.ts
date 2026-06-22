// Update this with your real WhatsApp number (international format, no +, no spaces)
export const WHATSAPP_NUMBER = '919876543210';
export const CLINIC_NAME = 'Bright Smile Dental';
export const CLINIC_PHONE = '+91 98765 43210';
export const CLINIC_EMAIL = 'hello@brightsmile.dental';
export const CLINIC_ADDRESS = '12 Wellness Avenue, Andheri West, Mumbai 400053';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
