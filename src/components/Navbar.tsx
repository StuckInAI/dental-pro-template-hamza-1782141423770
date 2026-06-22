import { useState, useEffect } from 'react';
import { Menu, X, Smile } from 'lucide-react';
import clsx from 'clsx';
import { buildWhatsAppLink, CLINIC_NAME } from '@/lib/config';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bookLink = buildWhatsAppLink(
    `Hi ${CLINIC_NAME}, I'd like to book an appointment. Please share available slots.`
  );

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-200 group-hover:scale-105 transition">
            <Smile className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-slate-900 text-lg">Bright Smile</div>
            <div className="text-xs text-slate-500 -mt-0.5">Dental Clinic</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-700 hover:text-cyan-600 transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={bookLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-cyan-200 transition"
          >
            Book on WhatsApp
          </a>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 mt-3 px-5 py-5 shadow-lg">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-cyan-600"
              >
                {l.label}
              </a>
            ))}
            <a
              href={bookLink}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-teal-600 text-white px-5 py-3 rounded-full text-sm font-semibold shadow"
            >
              Book on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
