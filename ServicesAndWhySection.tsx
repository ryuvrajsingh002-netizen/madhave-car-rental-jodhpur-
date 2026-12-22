import { motion } from 'framer-motion';
import { Compass, Crown, KeyRound, Navigation } from 'lucide-react';
import {
  RENTAL_SERVICES,
  WHY_CHOOSE_ITEMS,
  type RentalService,
} from '../data/fleetData';

function ServiceIcon({ iconKey }: { iconKey: RentalService['iconKey'] }) {
  const cls = 'h-6 w-6 text-[#00D5E8] transition-colors duration-200 group-hover:text-[#D4AF37]';
  switch (iconKey) {
    case 'key':
      return <KeyRound className={cls} />;
    case 'steering':
      return <Navigation className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
  }
}

export default function ServicesAndWhySection() {
  return (
    <>
      {/* Section: Rental Services */}
      <section id="services" className="relative bg-[#0B0B0D] py-20 lg:py-28 border-y border-white/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
                Tailored Mobility
              </p>
              <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl">
                Rental Services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0]">
              From independent drives through the Blue City to executive chauffeur hospitality for weddings and outstation tours.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RENTAL_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="showroom-card-surface group relative flex flex-col justify-between rounded-sm p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#00D5E8]/25 bg-[#081417]">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                    <span className="font-display text-2xl font-bold tracking-wider text-white/20 tabular-nums transition-colors group-hover:text-[#D4AF37]/60">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-bold tracking-[0.06em] text-white uppercase">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                    {service.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/8 pt-3.5 text-xs font-medium tracking-wide text-[#00D5E8]">
                  {service.detailNote}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Why Choose Mahadev Car Rental (echoing reference dark architectural center layout) */}
      <section className="relative overflow-hidden bg-[#050505] py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.05] blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
              Trusted in Jodhpur
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl text-balance">
              Why Choose <span className="metallic-gold-text">Mahadev Car Rental</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A0A0A0]">
              Built around straightforward booking, dependable vehicles, and responsive customer support across Jodhpur and Rajasthan.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col bg-[#0c0c0e] p-7 transition-colors duration-200 hover:bg-[#121316]"
              >
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#D4AF37] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="font-display mt-3 text-xl font-bold tracking-[0.05em] text-white uppercase transition-colors group-hover:text-[#00D5E8]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
