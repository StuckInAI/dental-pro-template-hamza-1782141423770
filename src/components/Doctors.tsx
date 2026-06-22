import { doctors } from '@/lib/data';

export default function Doctors() {
  return (
    <section id="doctors" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Meet Our Team</span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Award-Winning Specialists
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Our team of experienced dentists is committed to providing you with the best possible care.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {doctors.map((d) => (
            <div key={d.id} className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-cyan-100 transition-all duration-300">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent text-white">
                <h3 className="text-xl font-bold">{d.name}</h3>
                <p className="text-cyan-300 text-sm font-medium">{d.title}</p>
                <p className="mt-2 text-slate-200 text-sm leading-relaxed line-clamp-2">{d.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
