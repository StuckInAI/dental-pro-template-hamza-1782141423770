import { Award, Heart, Clock4, Zap } from 'lucide-react';

const features = [
  { icon: Award, title: 'Award-Winning Care', desc: 'Recognized as a top dental clinic for 5 years in a row.' },
  { icon: Heart, title: 'Painless Treatment', desc: 'Advanced anesthesia & sedation techniques for a comfortable experience.' },
  { icon: Clock4, title: 'Quick Appointments', desc: 'Same-day appointments available. No more waiting weeks.' },
  { icon: Zap, title: 'Latest Technology', desc: 'Digital X-rays, 3D scanning, laser dentistry & more.' },
];

export default function WhyUs() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-cyan-900 to-teal-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.15),transparent_50%)]"></div>

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-300 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Excellence In Every Smile
          </h2>
          <p className="mt-4 text-slate-300 text-lg">
            We combine cutting-edge dentistry with a warm, friendly atmosphere to deliver the very best results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center">
                <f.icon className="w-6 h-6 text-slate-900" strokeWidth={2.5} />
              </div>
              <h3 className="mt-4 font-bold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
