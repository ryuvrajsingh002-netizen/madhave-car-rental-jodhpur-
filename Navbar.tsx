import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS_INFO, buildQuickWhatsAppUrl } from '../data/fleetData';

interface NavbarProps {
  onBookNow: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cars', href: '#our-cars' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/95 border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.85)]'
          : 'bg-gradient-to-b from-[#050505]/90 via-[#050505]/45 to-transparent border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-[0.12em] text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#00D5E8] sm:text-2xl"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#A0A0A0] whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#00D5E8] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + WhatsApp quick icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00D5E8]/40 bg-[#0b2a30]/80 text-[#00D5E8] transition-all duration-200 hover:border-[#00D5E8] hover:bg-[#0f3f48] hover:text-white shrink-0"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={onBookNow}
            className="hidden showroom-cyan-btn h-10 items-center rounded-sm px-5 text-xs font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#101010] text-white transition-colors hover:border-[#00D5E8]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 bg-[#08080A] px-6 py-5 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="border-b border-white/5 py-3 text-base font-medium tracking-wide text-white/90 transition-colors hover:text-[#00D5E8]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookNow();
                }}
                className="showroom-cyan-btn flex h-11 w-full items-center justify-center rounded-sm text-xs font-semibold tracking-[0.14em] text-white uppercase"
              >
                Book Now
              </button>
              <a
                href={BUSINESS_INFO.phones[0].tel}
                className="flex h-11 w-full items-center justify-center rounded-sm border border-[#D4AF37]/40 bg-[#14120c] text-xs font-medium tracking-[0.1em] text-[#E5C76B]"
              >
                Call {BUSINESS_INFO.phones[0].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
