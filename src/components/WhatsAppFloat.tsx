import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_NAME } from '@/lib/config';

export default function WhatsAppFloat() {
  const link = buildWhatsAppLink(
    `Hi ${CLINIC_NAME}! I would like to book a dental appointment.`
  );
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Book on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></span>
      <span className="relative flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl shadow-green-400/40 transition">
        <MessageCircle className="w-5 h-5" />
        <span className="font-semibold text-sm hidden sm:inline">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
