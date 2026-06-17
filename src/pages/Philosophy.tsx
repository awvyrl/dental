import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart, Award, Eye, BookOpen, Users, Handshake } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { getWhatsAppUrl } from '@/utils/whatsapp';

const values = [
  { icon: Heart, title: 'Patient Comfort', desc: 'Every decision we make starts with one question: How will this make our patients feel?' },
  { icon: Award, title: 'Clinical Excellence', desc: 'We invest in ongoing education and the latest technology to deliver world-class outcomes.' },
  { icon: Eye, title: 'Transparent Care', desc: 'No hidden fees, no unnecessary treatments. Just honest recommendations you can trust.' },
  { icon: BookOpen, title: 'Continuous Learning', desc: 'Our team regularly attends advanced training to stay at the forefront of dental innovation.' },
  { icon: Users, title: 'Community Focus', desc: 'We believe in giving back through free dental days and local partnerships.' },
  { icon: Handshake, title: 'Lasting Relationships', desc: 'We\'re not just treating teeth — we\'re building lifelong partnerships with our patients.' },
];

const team = [
  {
    name: 'Dr. [DOCTOR_NAME]',
    title: 'Founder & Lead Dentist',
    bio: 'Harvard-trained prosthodontist with 15+ years of experience in cosmetic and restorative dentistry. Board-certified and passionate about creating beautiful, functional smiles.',
    image: '/images/team-dentist-portrait.jpg',
  },
  {
    name: 'Michael Torres, RDH',
    title: 'Senior Dental Hygienist',
    bio: 'Dedicated to preventive care and patient education. Michael ensures every cleaning is thorough, gentle, and tailored to your needs.',
    image: '/images/team-hygienist-portrait.jpg',
  },
];

export default function Philosophy() {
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
      <section ref={heroRef} className="bg-[#E3DCD5] min-h-[50vh] flex items-center justify-center pt-20 pb-16">
        <div className="text-center max-w-[640px] px-6">
          <p className="hero-anim label-style text-[#F4C430] mb-4">OUR APPROACH</p>
          <h1 className="hero-anim font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#3A3530] mb-6">
            Dentistry, Reimagined
          </h1>
          <p className="hero-anim font-body text-lg text-[#3A3530]/80">
            We believe dental care should be comfortable, transparent, and tailored to you.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-[#D6CCC3] py-24 md:py-36">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <ScrollReveal scale={0.96}>
                <img
                  src="/images/clinic-reception-wide.jpg"
                  alt="Clinic interior"
                  className="w-full rounded-xl object-cover aspect-[4/5]"
                />
              </ScrollReveal>
              <ScrollReveal scale={0.96} delay={0.15}>
                <img
                  src="/images/clinic-detail-comfort.jpg"
                  alt="Comfort amenities"
                  className="w-full rounded-xl object-cover aspect-[4/5] mt-8"
                />
              </ScrollReveal>
            </div>
            <div>
              <ScrollReveal>
                <p className="label-style text-[#F4C430] mb-4">OUR PHILOSOPHY</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] mb-6">
                  More Than Just Dentistry
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.15}>
                <p className="font-body text-base text-[#3A3530] leading-relaxed mb-4">
                  Founded in 2010, [CLINIC_NAME] began with a simple mission: to transform how people experience dental care.
                  Frustrated by cold, clinical environments and rushed appointments, Dr. [DOCTOR_NAME] envisioned a practice
                  where patients actually enjoy visiting.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="font-body text-base text-[#3A3530] leading-relaxed mb-4">
                  Today, that vision has grown into a thriving practice known for its warm atmosphere, cutting-edge technology,
                  and genuinely caring team. We treat every patient like family — because to us, you are.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="font-body text-base text-[#3A3530] leading-relaxed mb-8">
                  Our approach combines the precision of modern dentistry with the comfort of a spa-like experience.
                  From the moment you walk through our doors, you&apos;ll notice the difference.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/team-dentist-portrait.jpg"
                    alt="Signature"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-lg font-semibold text-[#3A3530]">Dr. [DOCTOR_NAME]</p>
                    <p className="font-body text-sm text-[#8A7E74]">Founder & Lead Dentist</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#D6CCC3] py-24 md:py-36">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <p className="label-style text-[#F4C430] text-center mb-4">WHAT DRIVES US</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
              Our Core Values
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <ScrollReveal key={i} y={30} delay={i * 0.12}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#E3DCD5] mb-5">
                    <v.icon size={28} className="text-[#F4C430]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#3A3530] mb-3">
                    {v.title}
                  </h3>
                  <p className="font-body text-sm text-[#8A7E74] leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-[#E3DCD5] py-24 md:py-36">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#3A3530] text-center mb-16">
              Meet Our Team
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-12">
            {team.map((member, i) => (
              <ScrollReveal key={i} y={40} delay={i * 0.15}>
                <div className="group">
                  <div className="overflow-hidden rounded-xl mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#3A3530] mb-1">
                    {member.name}
                  </h3>
                  <p className="label-style text-[#F4C430] mb-4">{member.title}</p>
                  <p className="font-body text-sm text-[#8A7E74] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <img
          src="/images/clinic-exterior.jpg"
          alt="Clinic exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2C2723]/60" />
        <div className="relative z-10 max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F0] mb-6">
              Experience the Difference
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-body text-lg text-[#F5F5F0]/85 mb-8">
              Personalized care makes all the difference. Schedule your visit and discover a new kind of dental experience.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976]"
            >
              Schedule a Consultation
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
