import { Smile, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { CLINIC_ADDRESS, CLINIC_EMAIL, CLINIC_PHONE } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-5 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
              <Smile className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-white text-lg">Bright Smile</div>
              <div className="text-xs text-slate-400 -mt-0.5">Dental Clinic</div>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Premium dental care delivered with compassion, precision and the latest technology.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-cyan-600 flex items-center justify-center transition"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-cyan-600 flex items-center justify-center transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-cyan-600 flex items-center justify-center transition"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-cyan-400">Services</a></li>
            <li><a href="#pricing" className="hover:text-cyan-400">Pricing</a></li>
            <li><a href="#doctors" className="hover:text-cyan-400">Our Doctors</a></li>
            <li><a href="#testimonials" className="hover:text-cyan-400">Testimonials</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Working Hours</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Mon – Fri: <span className="text-white">9:00 AM – 9:00 PM</span></li>
            <li>Saturday: <span className="text-white">10:00 AM – 7:00 PM</span></li>
            <li>Sunday: <span className="text-white">10:00 AM – 2:00 PM</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-cyan-400 shrink-0" />{CLINIC_ADDRESS}</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-cyan-400" />{CLINIC_PHONE}</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-cyan-400" />{CLINIC_EMAIL}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Bright Smile Dental Clinic. All rights reserved.
      </div>
    </footer>
  );
}
