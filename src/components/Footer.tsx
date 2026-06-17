import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { getWhatsAppUrl } from '@/utils/whatsapp';

const treatmentLinks = [
  'Preventive Care',
  'Cosmetic Dentistry',
  'Dental Implants',
  'Orthodontics',
  'Emergency Care',
];

const clinicLinks = [
  { label: 'About Us', href: '/philosophy' },
  { label: 'Our Team', href: '/philosophy#team' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Patient Reviews', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#2C2723]">
      {/* CTA Band */}
      <div className="border-b border-[#F5F5F0]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 text-center">
          <h3 className="font-display text-3xl md:text-4xl text-[#F5F5F0] mb-4">
            Ready to transform your smile?
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full transition-all hover:bg-[#F9D976] hover:scale-[1.03]"
            >
              Chat on WhatsApp
            </a>
            <span className="text-[#F5F5F0]/70 font-body text-sm">
              Or call us:{" "}
              <a href="tel:5551234567" className="text-[#F5F5F0] hover:text-[#F4C430] transition-colors">
                (555) 123-4567
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div>
            <h4 className="font-display text-xl text-[#F5F5F0] mb-4">[CLINIC_NAME]</h4>
            <p className="text-[#8A7E74] font-body text-sm leading-relaxed mb-6">
              Precision dentistry with a personal touch. Your comfort is our priority.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#8A7E74] hover:text-[#F4C430] transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-[#8A7E74] hover:text-[#F4C430] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Treatments */}
          <div>
            <h5 className="label-style text-[#F4C430] mb-5">Treatments</h5>
            <ul className="space-y-3">
              {treatmentLinks.map((link) => (
                <li key={link}>
                  <span className="text-[#8A7E74] font-body text-sm hover:text-[#F5F5F0] transition-colors cursor-default">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Clinic */}
          <div>
            <h5 className="label-style text-[#F4C430] mb-5">Clinic</h5>
            <ul className="space-y-3">
              {clinicLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#8A7E74] font-body text-sm hover:text-[#F5F5F0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h5 className="label-style text-[#F4C430] mb-5">Contact</h5>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#8A7E74] mt-0.5 flex-shrink-0" />
                <span className="text-[#8A7E74] font-body text-sm">
                  123 Comfort Lane, Suite 200
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#8A7E74] flex-shrink-0" />
                <a href="tel:5551234567" className="text-[#F5F5F0] font-body text-sm hover:text-[#F4C430] transition-colors">
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#8A7E74] flex-shrink-0" />
                <a href="mailto:hello@clinic.com" className="text-[#F5F5F0] font-body text-sm hover:text-[#F4C430] transition-colors">
                  hello@[clinic].com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-[#8A7E74] mt-0.5 flex-shrink-0" />
                <span className="text-[#8A7E74] font-body text-sm">
                  Mon–Fri: 8am–6pm<br />Sat: 9am–2pm
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#F5F5F0]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8A7E74] font-body text-xs">
            2025 [CLINIC_NAME]. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[#8A7E74] font-body text-xs">
            <span className="cursor-default">Privacy Policy</span>
            <span>|</span>
            <span className="cursor-default">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
