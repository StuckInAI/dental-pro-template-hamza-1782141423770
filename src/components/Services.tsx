import { Stethoscope, Sparkles, Smile, Anchor, Activity, Baby } from 'lucide-react';
import { services } from '@/lib/data';

const iconMap: Record<string, any> = {
  Stethoscope,
  Sparkles,
  Smile,
  Anchor,
  Activity,
  Baby,
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Complete Dental Care Under One Roof
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            From routine cleanings to advanced cosmetic procedures, we provide every dental treatment you'll ever need.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <div
                key={s.id}
                className="group relative bg-white border border-slate-100 hover:border-cyan-200 rounded-2xl p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-100 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-100 to-teal-100 group-hover:from-cyan-500 group-hover:to-teal-500 flex items-center justify-center transition-all">
                  <Icon className="w-7 h-7 text-cyan-600 group-hover:text-white transition" strokeWidth={2} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
