import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Star,
  Shield,
  Calendar,
  DollarSign,
  Cpu,
  Heart,
  ClipboardList,
  CheckCircle,
  Phone,
  MessageCircle,
} from 'lucide-react';
import ThreadWeave from '@/components/ThreadWeave';
import ScrollReveal from '@/components/ScrollReveal';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { getWhatsAppUrl, getServiceWhatsAppUrl } from '@/utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────── Hero Section ─────────────── */
function HeroSection() {
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Overline fade in
    if (overlineRef.current) {
      tl.fromTo(overlineRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 });
    }

    // Headline character animation
    if (headlineRef.current) {
      const text = headlineRef.current.textContent || '';
      headlineRef.current.innerHTML = '';
      const chars: HTMLSpanElement[] = [];
      for (let i = 0; i < text.length; i++) {
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.whiteSpace = text[i] === ' ' ? 'pre' : 'normal';
        span.textContent = text[i];
        headlineRef.current.appendChild(span);
        chars.push(span);
      }
      tl.fromTo(
        chars,
        { opacity: 0, y: 30, filter: 'blur(6px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)',
          duration: 0.8, stagger: 0.02, ease: 'elastic.out(0.8, 0.4)',
        },
        '-=0.2'
      );
    }

    // Subheadline
    if (subRef.current) {
      tl.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );
    }

    // CTAs
    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.3'
      );
    }

    return () => { tl.kill(); };
  }, []);

  return (
    <section className="relative min-h-[100dvh] overflow-hidden flex items-center">
      <ThreadWeave />
      {/* Radial gradient overlay for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(44, 39, 35, 0.55) 0%, rgba(44, 39, 35, 0.15) 60%, transparent 100%)',
        }}
      />
      <div className="relative z-[2] max-w-[1280px] mx-auto px-6 lg:px-10 py-32 w-full">
        <div className="max-w-[640px]">
          <p
            ref={overlineRef}
            className="label-style text-[#F4C430] mb-6 opacity-0"
          >
            PREMIUM DENTAL CARE IN [CITY_NAME]
          </p>
          <h1
            ref={headlineRef}
            className="font-display text-[40px] md:text-[56px] lg:text-[72px] font-bold text-[#F5F5F0] leading-[1.05] mb-6"
          >
            Where Your Perfect Smile Begins
          </h1>
          <p
            ref={subRef}
            className="font-body text-lg md:text-xl text-[#F5F5F0]/85 max-w-[520px] leading-relaxed opacity-0"
          >
            Experience dentistry reimagined — painless procedures, stunning results, and a team that truly cares about your comfort.
          </p>
          <div ref={ctaRef} className="flex flex-wrap gap-4 mt-10 opacity-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976] hover:scale-[1.03]"
            >
              Book Free Consultation
            </a>
            <a
              href="tel:5551234567"
              className="border-[1.5px] border-[#F5F5F0] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F5F5F0] hover:text-[#1A1A1A]"
            >
              Call Now
            </a>
          </div>
          {/* Trust badge */}
          <div className="flex items-center gap-4 mt-8 text-[#F5F5F0]/80 font-body text-sm">
            <span className="flex items-center gap-1">
              <Star size={14} className="text-[#F4C430] fill-[#F4C430]" /> 4.9 Rating
            </span>
            <span>|</span>
            <span>2,500+ Happy Patients</span>
            <span>|</span>
            <span>15+ Years of Excellence</span>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2 text-[#F5F5F0]/50">
        <span className="font-body text-xs uppercase tracking-wider">Scroll to explore</span>
        <ChevronDown size={20} className="animate-bounce" />
      </div>
    </section>
  );
}

/* ─────────────── Trust Bar ─────────────── */
function TrustBar() {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '2,500+', label: 'Smile Transformations' },
    { number: '500+', label: '5-Star Reviews' },
    { number: '99%', label: 'Pain-Free Technology' },
  ];

  return (
    <section className="bg-[#E3DCD5] py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} y={20} delay={i * 0.1} duration={0.6}>
              <div className="text-center">
                <p className="font-display text-4xl md:text-5xl font-bold text-[#F4C430] mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-sm text-[#3A3530] uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Why Choose Us ─────────────── */
function WhyChooseUs() {
  const features = [
    { icon: Shield, title: 'Painless Procedures', desc: 'Advanced sedation and comfort techniques ensure a relaxed experience.' },
    { icon: Calendar, title: 'Same-Day Appointments', desc: 'Flexible scheduling with minimal wait times for busy lifestyles.' },
    { icon: DollarSign, title: 'Transparent Pricing', desc: 'Clear, upfront costs with no hidden fees or surprises.' },
    { icon: Cpu, title: 'Advanced Technology', desc: 'State-of-the-art digital imaging and precision tools.' },
    { icon: Heart, title: 'Comfort-First Design', desc: 'Spa-like atmosphere with amenities for your relaxation.' },
    { icon: ClipboardList, title: 'Lifetime Care Plans', desc: 'Personalized ongoing care to maintain your healthy smile.' },
  ];

  return (
    <section className="bg-white py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <ScrollReveal>
              <p className="label-style text-[#F4C430] mb-4">THE [CLINIC_NAME] DIFFERENCE</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] leading-tight mb-12">
                Not Your Average Dental Visit
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <ScrollReveal key={i} y={30} delay={i * 0.1}>
                  <div className="group p-6 rounded-xl bg-[#FAF8F5] hover:bg-white hover:shadow-lg transition-all duration-400 hover:-translate-y-2">
                    <feature.icon size={28} className="text-[#F4C430] mb-4" strokeWidth={1.5} />
                    <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm text-[#8A7E74] leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
          {/* Right: Doctor portrait */}
          <ScrollReveal scale={0.96} duration={1}>
            <div className="relative">
              <img
                src="/images/team-dentist-portrait.jpg"
                alt="Dr. [DOCTOR_NAME]"
                className="w-full rounded-2xl object-cover aspect-[3/4]"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <p className="font-display text-lg font-semibold text-[#3A3530]">Dr. [DOCTOR_NAME]</p>
                <p className="font-body text-sm text-[#8A7E74]">Lead Dentist & Founder</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Services Showcase ─────────────── */
function ServicesShowcase() {
  const services = [
    { img: '/images/dental-implant-model.jpg', name: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement that restores function and beauty.' },
    { img: '/images/patient-smile.jpg', name: 'Smile Makeover', desc: 'Complete aesthetic transformation tailored to your unique facial features.' },
    { img: '/images/teeth-whitening.jpg', name: 'Teeth Whitening', desc: 'Professional-grade brightening for a radiant, confident smile.' },
    { img: '/images/orthodontic-consultation.jpg', name: 'Invisalign', desc: 'Invisible teeth straightening with clear, removable aligners.' },
    { img: '/images/dental-procedure-closeup.jpg', name: 'Root Canal Treatment', desc: 'Painless, precise care to save infected teeth and relieve discomfort.' },
    { img: '/images/treatment-room.jpg', name: 'Crowns & Bridges', desc: 'Restoring strength and beauty to damaged or missing teeth.' },
  ];

  return (
    <section className="bg-[#FAF8F5] py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <p className="label-style text-[#F4C430] text-center mb-4">COMPREHENSIVE CARE</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
            Services Designed Around You
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={i} y={40} delay={i * 0.12}>
              <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-2">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={service.img}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-2">
                    {service.name}
                  </h3>
                  <p className="font-body text-sm text-[#8A7E74] leading-relaxed mb-4">
                    {service.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <Link
                      to="/treatments"
                      className="font-body text-xs font-semibold uppercase tracking-wider text-[#F4C430] hover:underline"
                    >
                      Learn More &rarr;
                    </Link>
                    <a
                      href={getServiceWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-body text-xs text-[#25D366] hover:underline"
                    >
                      <MessageCircle size={14} /> Book via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Experience Section ─────────────── */
function ExperienceSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      <img
        src="/images/clinic-interior-wide.jpg"
        alt="Clinic interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#2C2723]/65" />
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 py-24 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F0] mb-6">
            Step Into a Space Designed for Your Comfort
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="font-body text-lg text-[#F5F5F0]/85 max-w-[640px] mx-auto mb-10">
            From aromatherapy to noise-canceling headphones, every detail is crafted to make your visit feel like self-care, not a chore.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full opacity-60 cursor-not-allowed">
              Take a Virtual Tour
            </button>
            <a
              href={getWhatsAppUrl('Hi [CLINIC_NAME], I\'d like to know more about your amenities')}
              target="_blank"
              rel="noopener noreferrer"
              className="border-[1.5px] border-[#F5F5F0] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F5F5F0] hover:text-[#1A1A1A]"
            >
              Ask About Amenities on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─────────────── Smile Gallery Preview ─────────────── */
function SmileGalleryPreview() {
  const cases = [
    { img: '/images/before-after-1.jpg', title: 'Complete Smile Makeover' },
    { img: '/images/before-after-2.jpg', title: 'Professional Whitening' },
    { img: '/images/before-after-3.jpg', title: 'Dental Implant Restoration' },
    { img: '/images/before-after-4.jpg', title: 'Invisalign Transformation' },
  ];

  return (
    <section className="bg-white py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <p className="label-style text-[#F4C430] text-center mb-4">REAL RESULTS</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
            Transformations That Speak for Themselves
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-8">
          {cases.map((item, i) => (
            <ScrollReveal key={i} y={40} delay={i * 0.12}>
              <div>
                <BeforeAfterSlider
                  beforeImage={item.img}
                  afterImage={item.img}
                />
                <p className="font-display text-lg font-semibold text-[#3A3530] mt-4 text-center">
                  {item.title}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <Link
              to="/gallery"
              className="bg-[#3A3530] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#2C2723]"
            >
              View Full Gallery
            </Link>
            <a
              href={getWhatsAppUrl('Hi [CLINIC_NAME], I\'m interested in a smile transformation')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Get Your Transformation Started
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─────────────── Testimonials ─────────────── */
function Testimonials() {
  const testimonials = [
    {
      quote: "I used to dread going to the dentist. Now I actually look forward to my appointments. The team makes you feel like family.",
      name: 'Sarah Mitchell',
      treatment: 'Smile Makeover',
      avatar: '/images/avatar-1.jpg',
    },
    {
      quote: "The level of care and attention to detail is unmatched. My implants look and feel completely natural. Best decision I ever made.",
      name: 'James Rodriguez',
      treatment: 'Dental Implants',
      avatar: '/images/avatar-2.jpg',
    },
    {
      quote: "From the warm welcome at reception to the gentle treatment, every aspect exceeded my expectations. Truly a premium experience.",
      name: 'Emily Chen',
      treatment: 'Invisalign',
      avatar: '/images/avatar-3.jpg',
    },
  ];

  return (
    <section className="bg-[#E3DCD5] py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <p className="label-style text-[#F4C430] text-center mb-4">PATIENT STORIES</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
            Hear From Those Who&apos;ve Transformed Their Smiles
          </h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} y={40} delay={i * 0.15}>
              <div className="bg-[#D6CCC3] rounded-2xl p-8 md:p-10 h-full">
                <p className="font-display text-5xl text-[#F4C430]/20 leading-none mb-4">&ldquo;</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="text-[#F4C430] fill-[#F4C430]" />
                  ))}
                </div>
                <p className="font-body text-base text-[#3A3530] italic leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-body text-sm font-semibold text-[#3A3530]">{t.name}</p>
                    <p className="font-body text-xs text-[#8A7E74]">{t.treatment}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <div className="text-center mt-12">
            <p className="font-body text-sm text-[#8A7E74] mb-4">
              <Star size={14} className="inline text-[#F4C430] fill-[#F4C430] mr-1" />
              500+ 5-Star Reviews on Google
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Join Our Happy Patients — Book on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─────────────── Meet the Doctor ─────────────── */
function MeetDoctor() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal scale={0.96} duration={1}>
            <img
              src="/images/team-dentist-portrait.jpg"
              alt="Dr. [DOCTOR_NAME]"
              className="w-full rounded-2xl object-cover aspect-[3/4]"
            />
          </ScrollReveal>
          <div>
            <ScrollReveal>
              <p className="label-style text-[#F4C430] mb-4">MEET YOUR DENTIST</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] mb-2">
                Dr. [DOCTOR_NAME]
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-body text-lg text-[#8A7E74] mb-6">
                DMD, MS | Prosthodontics & Cosmetic Dentistry
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="font-body text-base text-[#3A3530] leading-relaxed mb-8">
                With over 15 years of experience in restorative and cosmetic dentistry, Dr. [DOCTOR_NAME]
                combines clinical excellence with an artistic eye. Trained at Harvard School of Dental
                Medicine and board-certified in prosthodontics, she believes every patient deserves a
                smile that reflects their true self.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <div className="flex flex-wrap gap-3 mb-8">
                {['Harvard DMD', 'Board Certified', 'AAED Member', 'Invisalign Diamond'].map((cred) => (
                  <span
                    key={cred}
                    className="bg-[#FAF8F5] text-[#3A3530] font-body text-xs font-semibold px-4 py-2 rounded-full"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/philosophy"
                  className="bg-[#3A3530] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#2C2723]"
                >
                  Learn More About Dr. [DOCTOR_NAME]
                </Link>
                <a
                  href={getWhatsAppUrl('Hi [CLINIC_NAME], I\'d like to chat with Dr. [DOCTOR_NAME]')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border-[1.5px] border-[#3A3530] text-[#3A3530] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#3A3530] hover:text-[#F5F5F0]"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FAQ Accordion ─────────────── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'Is the consultation really free?', a: 'Yes, your initial consultation is completely free with no obligations. We\'ll discuss your goals, examine your oral health, and provide a personalized treatment plan.' },
    { q: 'Do you offer painless treatments?', a: 'Absolutely. We use advanced sedation options, local anesthesia techniques, and comfort amenities to ensure every procedure is as comfortable as possible.' },
    { q: 'How long does a smile makeover take?', a: 'Depending on complexity, a smile makeover can take anywhere from 2 weeks to 3 months. We\'ll provide a detailed timeline during your consultation.' },
    { q: 'What payment options do you accept?', a: 'We accept all major insurance plans, credit cards, HSAs/FSAs, and offer flexible financing options through CareCredit.' },
    { q: 'Do you provide emergency dental care?', a: 'Yes, we reserve same-day appointments for dental emergencies. Call us immediately if you\'re experiencing pain or trauma.' },
    { q: 'How do I book an appointment?', a: 'The easiest way is through WhatsApp — just click the chat button. You can also call us at (555) 123-4567 or use our online booking form.' },
    { q: 'What COVID-19 safety measures do you follow?', a: 'We maintain hospital-grade sterilization, HEPA air filtration, and enhanced cleaning protocols to ensure your safety.' },
    { q: 'Do you treat children and families?', a: 'Yes, we welcome patients of all ages. Our team is experienced in pediatric dentistry and family care.' },
  ];

  return (
    <section className="bg-[#FAF8F5] py-24 md:py-36">
      <div className="max-w-[800px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <p className="label-style text-[#F4C430] text-center mb-4">COMMON QUESTIONS</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
            Everything You Need to Know
          </h2>
        </ScrollReveal>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} y={20} delay={i * 0.05}>
              <div className="bg-white rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-display text-lg font-semibold text-[#3A3530] pr-4">
                    {faq.q}
                  </span>
                  <span className={`text-[#F4C430] text-2xl font-light transition-transform duration-300 flex-shrink-0 ${openIndex === i ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-48' : 'max-h-0'}`}
                >
                  <p className="px-6 pb-6 font-body text-sm text-[#8A7E74] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <div className="text-center mt-12 p-8 bg-white rounded-xl">
            <p className="font-body text-base text-[#3A3530] mb-4">
              Still have questions? Chat with us on WhatsApp — we&apos;re here to help!
            </p>
            <a
              href={getWhatsAppUrl('Hi [CLINIC_NAME], I have a question about your services')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#128C7E]"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}



/* ─────────────── Final CTA ─────────────── */
function FinalCTA() {
  return (
    <section className="bg-[#1A1A1A] py-24 md:py-36">
      <div className="max-w-[800px] mx-auto px-6 lg:px-10 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F0] mb-6">
            Your New Smile is Just One Message Away
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="font-body text-lg text-[#F5F5F0]/85 mb-10">
            Book your free consultation today. No obligations, just expert guidance on your smile journey.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F4C430] text-[#1A1A1A] font-body text-base font-semibold uppercase tracking-[1.5px] px-10 py-5 rounded-full transition-all hover:bg-[#F9D976] hover:scale-[1.03]"
            >
              Book Free Consultation on WhatsApp
            </a>
            <a
              href="tel:5551234567"
              className="border-[1.5px] border-[#F5F5F0] text-[#F5F5F0] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F5F5F0] hover:text-[#1A1A1A] flex items-center gap-2"
            >
              <Phone size={16} /> Call (555) 123-4567
            </a>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4}>
          <div className="flex items-center justify-center gap-2 mt-8">
            <CheckCircle size={18} className="text-[#7B9E7B]" />
            <p className="font-body text-sm text-[#F5F5F0]/70">
              Available for same-day emergency appointments
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─────────────── Home Page ─────────────── */
export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <WhyChooseUs />
      <ServicesShowcase />
      <ExperienceSection />
      <SmileGalleryPreview />
      <Testimonials />
      <MeetDoctor />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
