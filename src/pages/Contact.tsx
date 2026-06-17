import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getWhatsAppUrl } from '@/utils/whatsapp';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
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

  return (
    <main className="pt-20">
      {/* Hero */}
      <section ref={heroRef} className="bg-[#E3DCD5] min-h-[40vh] flex items-center justify-center pt-20 pb-16">
        <div className="text-center max-w-[640px] px-6">
          <p className="hero-anim label-style text-[#F4C430] mb-4">GET IN TOUCH</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            Let&apos;s Connect
          </h1>
          <p className="hero-anim font-body text-lg text-[#3A3530]/80">
            Whether it&apos;s your first visit or a follow-up, we&apos;re here for you.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="bg-[#D6CCC3] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[55%_45%] gap-16">
            {/* Form */}
            <ScrollReveal>
              <div>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="label-style text-[#3A3530] mb-2 block">Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-[#E3DCD5] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="label-style text-[#3A3530] mb-2 block">Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-[#E3DCD5] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="label-style text-[#3A3530] mb-2 block">Subject</label>
                      <input
                        type="text"
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full bg-[#E3DCD5] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all"
                        placeholder="How can we help?"
                      />
                    </div>
                    <div>
                      <label className="label-style text-[#3A3530] mb-2 block">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-[#E3DCD5] border border-transparent rounded-lg px-4 py-3.5 font-body text-sm text-[#3A3530] focus:border-[#F4C430] focus:outline-none focus:ring-1 focus:ring-[#F4C430]/30 transition-all resize-none"
                        placeholder="Tell us more..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] py-4 rounded-full transition-all hover:bg-[#F9D976] flex items-center justify-center gap-2"
                    >
                      <Send size={16} /> Send Message
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-[#7B9E7B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MessageCircle size={32} className="text-[#7B9E7B]" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#3A3530] mb-3">
                      Thank You!
                    </h3>
                    <p className="font-body text-base text-[#8A7E74] max-w-[400px] mx-auto">
                      We&apos;ve received your message and will get back to you within 24 hours.
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-4">Visit Us</h3>
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-[#F4C430] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-body text-sm text-[#3A3530]">123 Comfort Lane, Suite 200</p>
                      <p className="font-body text-sm text-[#8A7E74]">Your City, ST 12345</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-4">Call Us</h3>
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-[#F4C430] flex-shrink-0" />
                    <a href="tel:5551234567" className="font-body text-sm text-[#3A3530] hover:text-[#F4C430] transition-colors">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-4">Email Us</h3>
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="text-[#F4C430] flex-shrink-0" />
                    <a href="mailto:hello@clinic.com" className="font-body text-sm text-[#3A3530] hover:text-[#F4C430] transition-colors">
                      hello@[clinic].com
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-4">Hours</h3>
                  <div className="flex items-start gap-3">
                    <Clock size={20} className="text-[#F4C430] mt-0.5 flex-shrink-0" />
                    <div className="space-y-1">
                      <p className="font-body text-sm text-[#3A3530]">Mon–Fri: 8am–6pm</p>
                      <p className="font-body text-sm text-[#3A3530]">Sat: 9am–2pm</p>
                      <p className="font-body text-sm text-[#8A7E74]">Sun: Closed</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle size={24} className="text-[#25D366]" />
                    <h4 className="font-display text-lg font-semibold text-[#3A3530]">Prefer WhatsApp?</h4>
                  </div>
                  <p className="font-body text-sm text-[#8A7E74] mb-4">
                    Get instant responses, share photos of your concern, and book appointments — all through WhatsApp.
                  </p>
                  <p className="font-body text-xs text-[#7B9E7B] mb-4">
                    We typically reply within 15 minutes
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-body text-sm font-semibold uppercase tracking-[1.5px] py-4 rounded-full transition-all hover:bg-[#128C7E]"
                  >
                    <MessageCircle size={18} /> Start Chat on WhatsApp
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-[#D6CCC3] pb-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <div className="w-full h-[400px] bg-[#E3DCD5]/50 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-[#8A7E74] mx-auto mb-3" />
                <p className="font-body text-sm text-[#8A7E74]">123 Comfort Lane, Suite 200</p>
                <p className="font-body text-xs text-[#8A7E74]/70 mt-1">Google Maps Embed Placeholder</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
