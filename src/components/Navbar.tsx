import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '@/utils/whatsapp';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/philosophy' },
  { label: 'Services', href: '/treatments' },
  { label: 'Smile Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const showSolid = !isHome || scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          showSolid
            ? 'bg-[#D6CCC3]/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className={`font-display text-xl font-semibold tracking-wide transition-colors duration-400 ${
                showSolid ? 'text-[#3A3530]' : 'text-[#F5F5F0]'
              }`}
            >
              [CLINIC_NAME]
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative font-body text-[13px] font-semibold uppercase tracking-[2px] transition-colors duration-250 group ${
                    showSolid ? 'text-[#3A3530]' : 'text-[#F5F5F0]'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-[#F4C430] origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100" />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:5551234567"
                className={`flex items-center gap-2 font-body text-[13px] font-semibold transition-colors duration-250 ${
                  showSolid ? 'text-[#3A3530]' : 'text-[#F5F5F0]'
                }`}
              >
                <Phone size={16} />
                (555) 123-4567
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F4C430] text-[#1A1A1A] font-body text-[13px] font-semibold uppercase tracking-[1.5px] px-6 py-3 rounded-full transition-all duration-250 hover:bg-[#F9D976] hover:scale-[1.03]"
              >
                Book on WhatsApp
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${
                showSolid ? 'text-[#3A3530]' : 'text-[#F5F5F0]'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#D6CCC3] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-4xl text-[#3A3530] hover:text-[#F4C430] transition-colors"
              style={{
                transitionDelay: mobileOpen ? `${i * 100}ms` : '0ms',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-[#F4C430] text-[#1A1A1A] font-body text-sm font-semibold uppercase tracking-[1.5px] px-8 py-4 rounded-full"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
