import { Clock, Check, MessageCircle } from 'lucide-react';
import clsx from 'clsx';
import { procedures } from '@/lib/data';
import { buildWhatsAppLink, CLINIC_NAME } from '@/lib/config';

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Procedure Charges
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            No hidden costs, ever. Below are our most common treatment prices. Final cost may vary based on your specific case.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {procedures.map((p) => {
            const msg = `Hi ${CLINIC_NAME}, I'd like to book an appointment for *${p.name}* (${p.price}). Please share available slots.`;
            const link = buildWhatsAppLink(msg);

            return (
              <div
                key={p.id}
                className={clsx(
                  'relative bg-white rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5',
                  p.popular
                    ? 'border-cyan-300 shadow-lg shadow-cyan-100'
                    : 'border-slate-100 hover:border-cyan-200'
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3 right-5 bg-gradient-to-r from-cyan-600 to-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-cyan-200">
                    Popular
                  </span>
                )}

                <h3 className="text-lg font-bold text-slate-900 pr-12">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed min-h-[40px]">{p.description}</p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    {p.price}
                  </span>
                  {p.price !== 'On Consultation' && (
                    <span className="text-xs text-slate-500 ml-1">onwards</span>
                  )}
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{p.duration}</span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Check className="w-3.5 h-3.5 text-cyan-600" /> Sterilized instruments
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Check className="w-3.5 h-3.5 text-cyan-600" /> Expert specialist care
                  </div>
                </div>

                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition shadow-md shadow-green-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          * All prices are inclusive of consultation. EMI options available for treatments above ₹10,000.
        </p>
      </div>
    </section>
  );
}
