import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getWhatsAppUrl } from '@/utils/whatsapp';

export default function Appointments() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(
      heroRef.current.querySelectorAll('.hero-anim'),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = [
    'Checkup & Cleaning',
    'Teeth Whitening',
    'Dental Implants',
    'Invisalign Consultation',
    'Cosmetic Dentistry',
    'Emergency Care',
    'Other',
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section ref={heroRef} className="bg-[#D6CCC3] min-h-[50vh] flex items-center justify-center pt-20 pb-16">
        <div className="text-center max-w-[640px] px-6">
          <p className="hero-anim label-style text-[#F4C430] mb-4">BOOK A VISIT</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            Schedule Your Appointment
          </h1>
          <p className="hero-anim font-body text-lg text-[#3A3530]/80">
            Easy online booking. Same-week availability for most services.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="bg-[#E3DCD5] py-20 md:py-28">
        <div className="max-w-[640px] mx-auto px-6 lg:px-10">
          {!submitted ? (
            <ScrollReveal>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="label-style text-[#3A3530] mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label-style text-[#3A3530] mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="label-style text-[#3A3530] mb-2 block">Phone</label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label-style text-[#3A3530] mb-2 block">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={formState.date}
                      onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                      className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="label-style text-[#3A3530] mb-2 block">Service</label>
                    <select
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label-style text-[#3A3530] mb-2 block">Notes (Optional)</label>
                  <textarea
                    rows={4}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    className="w-full bg-[#D6CCC3] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all resize-none"
                    placeholder="Any specific concerns or requests..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#F4C430] text-[#1A1A1A] font-body text-base font-semibold uppercase tracking-[1.5px] py-4 rounded-full transition-all hover:bg-[#F9D976] flex items-center justify-center gap-2"
                >
                  <Send size={16} /> Request Appointment
                </button>
                <p className="text-center font-body text-xs text-[#8A7E74]">
                  Need faster response?{' '}
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    Chat on WhatsApp instead
                  </a>
                </p>
              </form>
            </ScrollReveal>
          ) : (
            <ScrollReveal>
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-[#7B9E7B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={32} className="text-[#7B9E7B]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#3A3530] mb-3">
                  Thank You!
                </h3>
                <p className="font-body text-base text-[#8A7E74] max-w-[400px] mx-auto">
                  We&apos;ve received your request and will confirm your appointment within 24 hours.
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-[#D6CCC3] py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <ScrollReveal y={20}>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#E3DCD5] rounded-full flex items-center justify-center mb-4">
                  <Phone size={20} className="text-[#F4C430]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#3A3530] mb-1">
                  (555) 123-4567
                </h3>
                <p className="font-body text-xs text-[#8A7E74]">Mon–Fri, 8am–6pm</p>
              </div>
            </ScrollReveal>
            <ScrollReveal y={20} delay={0.1}>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#E3DCD5] rounded-full flex items-center justify-center mb-4">
                  <Mail size={20} className="text-[#F4C430]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#3A3530] mb-1">
                  hello@[clinic].com
                </h3>
                <p className="font-body text-xs text-[#8A7E74]">We reply within 24 hours</p>
              </div>
            </ScrollReveal>
            <ScrollReveal y={20} delay={0.2}>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#E3DCD5] rounded-full flex items-center justify-center mb-4">
                  <MapPin size={20} className="text-[#F4C430]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#3A3530] mb-1">
                  123 Comfort Lane, Suite 200
                </h3>
                <p className="font-body text-xs text-[#8A7E74]">Your City, ST 12345</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F5F5F0] mb-6">
              Questions? We&apos;re Here to Help.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#128C7E]"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
