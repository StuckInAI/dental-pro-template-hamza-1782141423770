import { ShieldCheck, Star, Calendar, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_NAME } from '@/lib/config';

export default function Hero() {
  const book = buildWhatsAppLink(
    `Hi ${CLINIC_NAME}, I'd like to book a consultation. Could you share your available slots?`
  );

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* background gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-50 via-white to-teal-50"></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 bg-white border border-cyan-200 text-cyan-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
            <Star className="w-3.5 h-3.5 fill-cyan-500 text-cyan-500" />
            Rated 4.9/5 by 2,000+ happy patients
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Your <span className="bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">Perfect Smile</span> Starts Here
          </h1>

          <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-xl">
            Modern dental care with painless treatments, transparent pricing and a team that genuinely cares. Book your visit in under 60 seconds — straight on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={book}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-6 py-3.5 rounded-full font-semibold shadow-xl shadow-cyan-200 transition group"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-cyan-300 text-slate-800 px-6 py-3.5 rounded-full font-semibold transition"
            >
              View Pricing
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <div className="text-2xl font-bold text-slate-900">15+</div>
              <div className="text-xs text-slate-500 mt-0.5">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">10K+</div>
              <div className="text-xs text-slate-500 mt-0.5">Happy Patients</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">25+</div>
              <div className="text-xs text-slate-500 mt-0.5">Expert Doctors</div>
            </div>
          </div>
        </div>

        <div className="relative animate-fadeUp">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-cyan-200/50">
            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000&q=80&auto=format&fit=crop"
              alt="Modern dental clinic"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 via-transparent to-transparent"></div>
          </div>

          {/* floating cards */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float">
            <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">100% Sterilized</div>
              <div className="text-xs text-slate-500">Hospital grade safety</div>
            </div>
          </div>

          <div className="absolute -top-6 -right-2 bg-white rounded-2xl shadow-xl p-4 hidden sm:flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="flex -space-x-2">
              <img src="https://i.pravatar.cc/40?img=47" className="w-9 h-9 rounded-full border-2 border-white" alt="" />
              <img src="https://i.pravatar.cc/40?img=12" className="w-9 h-9 rounded-full border-2 border-white" alt="" />
              <img src="https://i.pravatar.cc/40?img=44" className="w-9 h-9 rounded-full border-2 border-white" alt="" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">2,000+ Reviews</div>
              <div className="flex items-center gap-0.5 text-xs text-amber-500">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
