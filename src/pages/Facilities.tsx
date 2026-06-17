import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Wifi, Coffee, Headphones, Thermometer, Tv, Pill,
  Accessibility, Car,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getWhatsAppUrl } from '@/utils/whatsapp';

const amenities = [
  { icon: Wifi, label: 'Complimentary Wi-Fi' },
  { icon: Coffee, label: 'Refreshment Bar' },
  { icon: Headphones, label: 'Noise-Canceling Headphones' },
  { icon: Thermometer, label: 'Warm Blankets' },
  { icon: Tv, label: 'TVs with Streaming' },
  { icon: Pill, label: 'Sedation Options' },
  { icon: Accessibility, label: 'Wheelchair Accessible' },
  { icon: Car, label: 'Ample Parking' },
];

const galleryImages = [
  { src: '/images/hero-clinic-interior.jpg', alt: 'Reception area', span: 'col-span-2 row-span-2' },
  { src: '/images/treatment-room.jpg', alt: 'Treatment room', span: 'col-span-1 row-span-1' },
  { src: '/images/modern-equipment.jpg', alt: 'Advanced equipment', span: 'col-span-1 row-span-1' },
  { src: '/images/clinic-reception-wide.jpg', alt: 'Reception desk', span: 'col-span-1 row-span-1' },
  { src: '/images/comfortable-patient-chair.jpg', alt: 'Patient comfort', span: 'col-span-1 row-span-1' },
  { src: '/images/clinic-detail-comfort.jpg', alt: 'Comfort amenities', span: 'col-span-2 row-span-1' },
  { src: '/images/amenities-detail.jpg', alt: 'Patient amenities', span: 'col-span-1 row-span-1' },
  { src: '/images/clinic-interior-wide.jpg', alt: 'Waiting lounge', span: 'col-span-2 row-span-1' },
];

export default function Facilities() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(
      heroRef.current.querySelectorAll('.hero-anim'),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <img
          src="/images/hero-clinic-interior.jpg"
          alt="Clinic interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2C2723]/50" />
        <div ref={heroRef} className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 py-16 w-full">
          <p className="hero-anim label-style text-[#F4C430] mb-4">OUR SPACE</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F0] mb-4">
            Designed Around You
          </h1>
          <p className="hero-anim font-body text-lg text-[#F5F5F0]/85 max-w-[520px]">
            Every detail, from the lighting to the chair, chosen for your comfort.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-[#D6CCC3] py-24 md:py-36">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <p className="label-style text-[#F4C430] text-center mb-4">TAKE A LOOK</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
              Our Clinic in Photos
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.06} className={img.span}>
                <div className="group overflow-hidden rounded-lg h-full">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-[#E3DCD5] py-24 md:py-36">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-12">
              Patient Amenities
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {amenities.map((a, i) => (
              <ScrollReveal key={i} y={20} delay={i * 0.06}>
                <div className="flex items-center gap-4 p-4 bg-[#D6CCC3] rounded-xl">
                  <a.icon size={20} className="text-[#F4C430] flex-shrink-0" />
                  <span className="font-body text-sm text-[#3A3530]">{a.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <img
          src="/images/treatment-room.jpg"
          alt="Treatment room"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2C2723]/60" />
        <div className="relative z-10 max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F0] mb-6">
              See Our Space in Person
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-body text-lg text-[#F5F5F0]/85 mb-8">
              Schedule a visit and experience our comfort-first approach firsthand.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a
              href={getWhatsAppUrl('Hi [CLINIC_NAME], I\'d like to schedule a visit to see your clinic')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Schedule a Visit
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
