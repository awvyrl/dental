import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ScrollReveal from '@/components/ScrollReveal';
import { getServiceWhatsAppUrl } from '@/utils/whatsapp';

type FilterType = 'All' | 'Implants' | 'Whitening' | 'Makeover' | 'Invisalign';

const cases = [
  { img: '/images/before-after-1.jpg', category: 'Makeover' as FilterType, name: 'Sarah M.', treatment: 'Complete Smile Makeover', quote: 'I can\'t stop smiling! The results exceeded my wildest expectations.' },
  { img: '/images/before-after-2.jpg', category: 'Whitening' as FilterType, name: 'David K.', treatment: 'Professional Whitening', quote: 'Ten shades brighter in one visit. Absolutely incredible!' },
  { img: '/images/before-after-3.jpg', category: 'Implants' as FilterType, name: 'Maria L.', treatment: 'Dental Implants', quote: 'My implant feels just like a real tooth. The process was so smooth.' },
  { img: '/images/before-after-4.jpg', category: 'Invisalign' as FilterType, name: 'Jennifer R.', treatment: 'Invisalign', quote: 'Straight teeth without anyone knowing I was wearing aligners!' },
  { img: '/images/before-after-1.jpg', category: 'Whitening' as FilterType, name: 'Robert T.', treatment: 'Whitening + Bonding', quote: 'Finally confident in photos. Thank you for the amazing work!' },
  { img: '/images/before-after-2.jpg', category: 'Makeover' as FilterType, name: 'Amanda S.', treatment: 'Full Smile Makeover', quote: 'Completely changed my life. I smile at everyone now!' },
];

const filters: FilterType[] = ['All', 'Implants', 'Whitening', 'Makeover', 'Invisalign'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const heroRef = useRef<HTMLDivElement>(null);

  const filteredCases = activeFilter === 'All'
    ? cases
    : cases.filter((c) => c.category === activeFilter);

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
          <p className="hero-anim label-style text-[#F4C430] mb-4">SMILE GALLERY</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            Real Transformations, Real Confidence
          </h1>
          <p className="hero-anim font-body text-lg text-[#3A3530]/80">
            Every smile here belongs to a real patient. These are the results you can expect.
          </p>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section className="bg-[#D6CCC3] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Filter tabs */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`font-body text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-full transition-all ${
                    activeFilter === f
                      ? 'bg-[#3A3530] text-[#F5F5F0]'
                      : 'bg-[#E3DCD5] text-[#3A3530] hover:bg-[#3A3530] hover:text-[#F5F5F0]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Gallery Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((item, i) => (
              <ScrollReveal key={`${item.name}-${i}`} y={40} delay={i * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                  <BeforeAfterSlider
                    beforeImage={item.img}
                    afterImage={item.img}
                    beforeLabel="Before"
                    afterLabel="After"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-lg font-semibold text-[#3A3530]">
                        {item.name}
                      </h3>
                      <span className="font-body text-xs text-[#8A7E74] bg-[#E3DCD5] px-3 py-1 rounded-full">
                        {item.treatment}
                      </span>
                    </div>
                    <p className="font-body text-sm text-[#8A7E74] italic mb-4">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <a
                      href={getServiceWhatsAppUrl(item.treatment)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-xs text-[#25D366] hover:underline"
                    >
                      Want Similar Results? Ask Us on WhatsApp
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F0] mb-6">
              Your Before &amp; After Story Starts Here
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <a
              href={getServiceWhatsAppUrl('Smile Transformation')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Start Your Transformation on WhatsApp
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
