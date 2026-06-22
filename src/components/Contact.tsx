import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_NAME, CLINIC_ADDRESS, CLINIC_EMAIL, CLINIC_PHONE } from '@/lib/config';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const msg = `Hi ${CLINIC_NAME}!%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Service:* ${form.service || 'General Consultation'}%0A*Message:* ${form.message || 'I would like to book an appointment.'}`;
    const link = `${buildWhatsAppLink('').split('?')[0]}?text=${msg}`;
    window.open(link, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Book Your Appointment
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Fill out the form and we'll send your booking request directly via WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* contact info */}
          <div className="lg:col-span-2 bg-gradient-to-br from-cyan-600 to-teal-700 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>

            <div className="relative">
              <h3 className="text-2xl font-bold">Visit Our Clinic</h3>
              <p className="mt-2 text-cyan-100 text-sm">We're here to help you smile brighter.</p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase text-cyan-200 tracking-wider">Address</div>
                    <div className="mt-0.5 text-sm leading-relaxed">{CLINIC_ADDRESS}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase text-cyan-200 tracking-wider">Phone</div>
                    <div className="mt-0.5 text-sm">{CLINIC_PHONE}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase text-cyan-200 tracking-wider">Email</div>
                    <div className="mt-0.5 text-sm">{CLINIC_EMAIL}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase text-cyan-200 tracking-wider">Hours</div>
                    <div className="mt-0.5 text-sm leading-relaxed">
                      Mon – Sat: 9 AM – 9 PM<br />Sun: 10 AM – 2 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 bg-slate-50 rounded-3xl p-8 border border-slate-100">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e: any) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">Phone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e: any) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-slate-700">Service of Interest</label>
              <select
                value={form.service}
                onChange={(e: any) => setForm({ ...form, service: e.target.value })}
                className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition"
              >
                <option value="">Select a service</option>
                <option>General Consultation</option>
                <option>Teeth Cleaning</option>
                <option>Root Canal Treatment</option>
                <option>Teeth Whitening</option>
                <option>Dental Implant</option>
                <option>Braces / Aligners</option>
                <option>Smile Makeover</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-slate-700">Message</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e: any) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us what you'd like to discuss..."
                className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-6 py-3.5 rounded-full font-semibold shadow-xl shadow-cyan-200 transition"
            >
              <Send className="w-4 h-4" />
              Send via WhatsApp
            </button>
            <p className="mt-3 text-xs text-center text-slate-500">
              You'll be redirected to WhatsApp with your details pre-filled.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
