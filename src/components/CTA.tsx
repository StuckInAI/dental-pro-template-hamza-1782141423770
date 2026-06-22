import { Calendar, Phone } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_NAME, CLINIC_PHONE } from '@/lib/config';

export default function CTA() {
  const book = buildWhatsAppLink(`Hi ${CLINIC_NAME}, I'd like to book an appointment.`);
  return (
    <section className="py-16 px-5 lg:px-8">
      <div className="max-w-6xl mx-auto bg-gradient-to-br from-cyan-600 via-teal-600 to-cyan-700 rounded-3xl p-10 lg:p-14 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-white/10 rounded-full"></div>

        <div className="relative grid lg:grid-cols-2 gap-6 items-center text-white">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Ready for your<br />brightest smile yet?
            </h2>
            <p className="mt-4 text-cyan-50 text-lg max-w-md">
              Book your appointment today and get a complimentary dental check-up worth ₹500.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
            <a
              href={book}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-700 hover:bg-cyan-50 px-6 py-3.5 rounded-full font-semibold shadow-xl transition"
            >
              <Calendar className="w-5 h-5" />
              Book on WhatsApp
            </a>
            <a
              href={`tel:${CLINIC_PHONE.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-6 py-3.5 rounded-full font-semibold backdrop-blur transition"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
