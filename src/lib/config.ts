// WhatsApp number in international format (no +, no spaces).
// Local: 03355912855  →  International (Pakistan +92): 923355912855
export const WHATSAPP_NUMBER = '923355912855';
export const CLINIC_NAME = 'Bright Smile Dental';
export const CLINIC_PHONE = '0335 5912855';
export const CLINIC_EMAIL = 'hello@brightsmile.dental';
export const CLINIC_ADDRESS = '12 Wellness Avenue, Andheri West, Mumbai 400053';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
