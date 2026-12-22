import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleetData';

interface AboutSectionProps {
  onBookNow: () => void;
}

export default function AboutSection({ onBookNow }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-white/8 bg-[#0A0A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
              Our Story · Jodhpur, Rajasthan
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold leading-[0.98] tracking-[0.04em] text-white uppercase sm:text-5xl text-balance">
              About <span className="metallic-gold-text">Mahadev Car Rental</span>
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-white/85 sm:text-base">
              Mahadev Car Rental provides dependable self-drive and chauffeur-driven car rental options in Jodhpur, Rajasthan. Whether you are visiting the Blue City for heritage sightseeing, arriving for a royal destination wedding, or heading out across Rajasthan on a road trip, our fleet is prepared to match the occasion.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
              From agile city favourites like the Maruti Suzuki Swift and Fronx to commanding SUVs like the Mahindra Thar and Scorpio and flagship luxury cars for milestone arrivals, we focus on straightforward booking, direct communication, and flexible rental options built around your schedule.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#A0A0A0]">
              <span className="inline-flex items-center gap-2 text-white/85">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                {BUSINESS_INFO.city}
              </span>
              <span className="inline-flex items-center gap-2 text-white/85 tabular-nums">
                <Phone className="h-4 w-4 text-[#00D5E8]" />
                {BUSINESS_INFO.phones[0].display}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookNow}
                className="showroom-cyan-btn h-11 rounded-sm px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap"
              >
                Reserve Your Car
              </button>
              <a
                href="#our-cars"
                className="flex h-11 items-center rounded-sm border border-white/15 bg-transparent px-6 text-xs font-semibold tracking-[0.14em] text-white/90 uppercase whitespace-nowrap transition-colors hover:border-[#D4AF37]/60 hover:text-[#F6E299]"
              >
                View Fleet
              </a>
            </div>
          </motion.div>

          {/* Luxury Jodhpur Heritage Showcase Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="showroom-gold-border relative h-full min-h-[300px] overflow-hidden rounded-sm bg-[#0c0d10]">
              <img
                src={BUSINESS_INFO.aboutImage}
                alt="Luxury black SUV parked in Jodhpur Rajasthan near Mehrangarh Fort at twilight"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-bold tracking-[0.08em] text-white uppercase">
                    {BUSINESS_INFO.tagline}
                  </p>
                  <p className="text-xs text-[#D4AF37]">
                    Self Drive &amp; With Driver Across Jodhpur
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
