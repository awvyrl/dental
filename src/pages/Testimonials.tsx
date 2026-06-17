import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star, Play } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';


const videoTestimonials = [
  { img: '/images/patient-smile.jpg', name: 'Sarah M.', treatment: 'Smile Makeover' },
  { img: '/images/consultation-discussion.jpg', name: 'James R.', treatment: 'Dental Implants' },
];

const textTestimonials = [
  {
    quote: "I never thought I'd say this about a dental visit, but I actually look forward to coming here. The team is incredible.",
    name: 'Emily Watson',
    treatment: 'Invisalign',
    date: 'December 2024',
    rating: 5,
  },
  {
    quote: "After years of being terrified of dentists, I finally found a place that understands anxiety. They made every step comfortable.",
    name: 'Michael Torres',
    treatment: 'Root Canal',
    date: 'November 2024',
    rating: 5,
  },
  {
    quote: "The attention to detail is remarkable. My veneers look completely natural — nobody can tell they're not my real teeth!",
    name: 'Lisa Chen',
    treatment: 'Porcelain Veneers',
    date: 'October 2024',
    rating: 5,
  },
  {
    quote: "From booking to follow-up, everything was seamless. The WhatsApp booking made it so easy to schedule around my work.",
    name: 'David Park',
    treatment: 'Teeth Whitening',
    date: 'October 2024',
    rating: 5,
  },
  {
    quote: "Dr. [DOCTOR_NAME] took the time to explain every option. No pressure, just expert guidance. I felt truly cared for.",
    name: 'Rachel Adams',
    treatment: 'Dental Implants',
    date: 'September 2024',
    rating: 5,
  },
  {
    quote: "The clinic itself is stunning — warm, calming, nothing like a typical dental office. The amenities are such a nice touch.",
    name: 'Thomas Wright',
    treatment: 'Regular Checkup',
    date: 'September 2024',
    rating: 5,
  },
  {
    quote: "My kids actually ask when we're going back! The pediatric care here is exceptional. Patient, gentle, and fun.",
    name: 'Maria Garcia',
    treatment: 'Family Dentistry',
    date: 'August 2024',
    rating: 5,
  },
  {
    quote: "Emergency appointment same day. They stayed late to fix my broken crown. Above and beyond service every time.",
    name: 'Kevin Lee',
    treatment: 'Emergency Crown',
    date: 'August 2024',
    rating: 5,
  },
  {
    quote: "The Invisalign journey was so smooth. Regular check-ins via WhatsApp, flexible appointments, amazing results.",
    name: 'Sophie Turner',
    treatment: 'Invisalign',
    date: 'July 2024',
    rating: 5,
  },
];

export default function Testimonials() {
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
      <section ref={heroRef} className="bg-[#D6CCC3] min-h-[50vh] flex items-center justify-center pt-20 pb-16">
        <div className="text-center max-w-[640px] px-6">
          <p className="hero-anim label-style text-[#F4C430] mb-4">TESTIMONIALS</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            What Our Patients Say
          </h1>
          <div className="hero-anim flex items-center justify-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-[#F4C430] fill-[#F4C430]" />
              ))}
            </div>
            <span className="font-body text-sm text-[#3A3530]">500+ Reviews | 4.9 Average Rating</span>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="bg-[#E3DCD5] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#3A3530] text-center mb-12">
              Featured Stories
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {videoTestimonials.map((v, i) => (
              <ScrollReveal key={i} y={30} delay={i * 0.15}>
                <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
                  <img
                    src={v.img}
                    alt={v.name}
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#2C2723]/40 group-hover:bg-[#2C2723]/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={24} className="text-[#3A3530] ml-1" fill="#3A3530" />
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <p className="font-display text-lg font-semibold text-white">{v.name}</p>
                    <p className="font-body text-sm text-white/80">{v.treatment}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Text Testimonials Grid */}
      <section className="bg-[#D6CCC3] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#3A3530] text-center mb-12">
              Patient Reviews
            </h2>
          </ScrollReveal>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {textTestimonials.map((t, i) => (
              <ScrollReveal key={i} y={20} delay={(i % 3) * 0.08}>
                <div className="break-inside-avoid bg-[#E3DCD5] rounded-xl p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={14} className="text-[#F4C430] fill-[#F4C430]" />
                    ))}
                  </div>
                  <p className="font-body text-sm text-[#3A3530] italic leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-body text-sm font-semibold text-[#3A3530]">{t.name}</p>
                      <p className="font-body text-xs text-[#8A7E74]">{t.treatment}</p>
                    </div>
                    <span className="font-body text-xs text-[#8A7E74]">{t.date}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F5F5F0] mb-6">
              Had a Great Experience?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-body text-lg text-[#F5F5F0]/85 mb-8">
              Share your story and help others discover the [CLINIC_NAME] difference.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <button
              onClick={() => alert('This would link to your Google Reviews page')}
              className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Leave a Google Review
            </button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
