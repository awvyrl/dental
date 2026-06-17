import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Shield, Sparkles, Sun, Smile, TreePine, AlertCircle,
  CheckCircle, MessageCircle, Phone,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getServiceWhatsAppUrl, getWhatsAppUrl } from '@/utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Shield,
    name: 'Preventive Care',
    desc: 'Regular checkups, cleanings, and early detection to keep your smile healthy for life.',
    features: ['Comprehensive Exams', 'Professional Cleanings', 'Oral Cancer Screening', 'Digital X-Rays'],
    image: '/images/dental-procedure-closeup.jpg',
  },
  {
    icon: Sparkles,
    name: 'Cosmetic Dentistry',
    desc: 'Transform your smile with veneers, bonding, and aesthetic enhancements.',
    features: ['Porcelain Veneers', 'Dental Bonding', 'Smile Design', 'Gum Contouring'],
    image: '/images/patient-smile.jpg',
  },
  {
    icon: TreePine,
    name: 'Dental Implants',
    desc: 'Permanent tooth replacement that looks, feels, and functions like natural teeth.',
    features: ['Single Tooth Implants', 'All-on-4', 'Implant Bridges', 'Bone Grafting'],
    image: '/images/dental-implant-model.jpg',
  },
  {
    icon: Smile,
    name: 'Orthodontics',
    desc: 'Straighten your teeth discreetly with Invisalign and modern braces.',
    features: ['Invisalign', 'Clear Braces', 'Retainers', 'Bite Correction'],
    image: '/images/orthodontic-consultation.jpg',
  },
  {
    icon: Sun,
    name: 'Teeth Whitening',
    desc: 'Professional-grade whitening for a brighter, more confident smile.',
    features: ['In-Office Whitening', 'Take-Home Kits', 'LED Acceleration', 'Sensitivity Care'],
    image: '/images/teeth-whitening.jpg',
  },
  {
    icon: AlertCircle,
    name: 'Emergency Dentistry',
    desc: 'Same-day care for dental emergencies including pain, trauma, and infections.',
    features: ['Same-Day Appointments', 'Pain Management', 'Tooth Repair', 'Infection Treatment'],
    image: '/images/treatment-room.jpg',
  },
];

export default function Treatments() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(
      heroRef.current.querySelectorAll('.hero-anim'),
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15,
        ease: 'power3.out', delay: 0.2,
      }
    );
  }, []);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section ref={heroRef} className="bg-[#D6CCC3] min-h-[50vh] flex items-center justify-center pt-20 pb-16">
        <div className="text-center max-w-[640px] px-6">
          <p className="hero-anim label-style text-[#F4C430] mb-4">OUR SERVICES</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            Comprehensive Dental Care
          </h1>
          <p className="hero-anim font-body text-lg text-[#3A3530]/80">
            From routine checkups to advanced procedures, we offer a full range of services to keep your smile healthy and beautiful.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#D6CCC3] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ScrollReveal key={i} y={30} delay={i * 0.08}>
                <div className="bg-[#E3DCD5] rounded-2xl overflow-hidden group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <service.icon size={24} className="text-[#F4C430]" strokeWidth={1.5} />
                      <h3 className="font-display text-2xl font-semibold text-[#3A3530]">
                        {service.name}
                      </h3>
                    </div>
                    <p className="font-body text-sm text-[#8A7E74] mb-5 leading-relaxed">
                      {service.desc}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-[#F4C430] flex-shrink-0" />
                          <span className="font-body text-sm text-[#3A3530]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={getServiceWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] text-white font-body text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-full transition-all hover:bg-[#128C7E]"
                    >
                      <MessageCircle size={14} /> Book on WhatsApp
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <img
          src="/images/treatment-room.jpg"
          alt="Treatment room"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2C2723]/60" />
        <div className="relative z-10 max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="label-style text-[#F4C430] mb-4">READY TO VISIT?</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F0] mb-6">
              Schedule Your Appointment
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-lg text-[#F5F5F0]/85 mb-8">
              Not sure what you need? Schedule a consultation and we&apos;ll guide you through the best options for your smile.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
              >
                Book on WhatsApp
              </a>
              <a
                href="tel:5551234567"
                className="flex items-center gap-2 border-[1.5px] border-[#F5F5F0] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F5F5F0] hover:text-[#1A1A1A]"
              >
                <Phone size={16} /> Call Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
