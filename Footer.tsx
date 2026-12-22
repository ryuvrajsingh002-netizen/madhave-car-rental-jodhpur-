import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  FLEET_VEHICLES,
  buildQuickWhatsAppUrl,
} from '../data/fleetData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-[0.12em] text-white uppercase"
            >
              {BUSINESS_INFO.brandName}
            </a>
            <p className="mt-2 text-xs font-medium tracking-[0.14em] text-[#D4AF37] uppercase">
              {BUSINESS_INFO.city}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A0A0A0]">
              {BUSINESS_INFO.tagline} Self-drive, chauffeur-driven, SUV, and luxury car rentals across Jodhpur and Rajasthan.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0A0]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Cars', href: '#our-cars' },
                { label: 'Services', href: '#services' },
                { label: 'About Us', href: '#about' },
                { label: 'Booking', href: '#booking' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#00D5E8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Car Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Car Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0A0]">
              {FLEET_VEHICLES.map((car) => (
                <li key={car.id}>
                  <a
                    href="#our-cars"
                    className="transition-colors hover:text-[#00D5E8]"
                  >
                    {car.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Contact Numbers
            </h3>
            <ul className="mt-4 space-y-2.5">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.raw}>
                  <a
                    href={phone.tel}
                    className="inline-flex items-center gap-2 text-sm text-white/90 tabular-nums transition-colors hover:text-[#D4AF37]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-sm border border-[#00D5E8]/45 bg-[#082227] px-4 text-xs font-semibold tracking-[0.12em] text-[#00D5E8] uppercase transition-colors hover:bg-[#00D5E8] hover:text-[#050505]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#A0A0A0] sm:flex-row">
          <p>Copyright © {BUSINESS_INFO.copyrightYear} Mahadev Car Rental. All rights reserved.</p>
          <p className="text-[#A0A0A0]/80">{BUSINESS_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
}
