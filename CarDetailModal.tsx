import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Phone, Users, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildQuickWhatsAppUrl,
  type CarVehicle,
} from '../data/fleetData';

interface CarDetailModalProps {
  car: CarVehicle | null;
  onClose: () => void;
  onBookCar: (carName: string) => void;
}

export default function CarDetailModal({
  car,
  onClose,
  onBookCar,
}: CarDetailModalProps) {
  useEffect(() => {
    if (!car) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [car, onClose]);

  return (
    <AnimatePresence>
      {car && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="car-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="showroom-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close vehicle details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#00D5E8] hover:text-[#00D5E8]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
              <div className="relative aspect-[4/3] bg-[#0a0b0d] lg:col-span-6 lg:aspect-auto">
                <img
                  src={car.image}
                  alt={car.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#08080A]/60" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
                    {car.category} · {car.idealFor}
                  </p>
                  <h3
                    id="car-modal-title"
                    className="font-display mt-2 text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-4xl"
                  >
                    {car.name}
                  </h3>

                  <p className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#D4AF37]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {car.seating}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{car.rentalOptions}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{car.priceLabel}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                    {car.detailedDescription}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {car.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00D5E8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = car.name;
                      onClose();
                      onBookCar(chosen);
                    }}
                    className="showroom-cyan-btn flex h-11 flex-1 items-center justify-center rounded-sm text-xs font-semibold tracking-[0.14em] text-white uppercase"
                  >
                    Book This Car
                  </button>
                  <a
                    href={buildQuickWhatsAppUrl(
                      `Hello Mahadev Car Rental - Jodhpur, I want to know availability and rental price for ${car.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showroom-gold-btn flex h-11 items-center justify-center gap-2 rounded-sm px-5 text-xs font-semibold tracking-[0.12em] text-[#F6E299] uppercase whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>

                <a
                  href={BUSINESS_INFO.phones[0].tel}
                  className="mt-3 inline-flex items-center justify-center gap-2 text-xs text-[#A0A0A0] transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Direct Call: {BUSINESS_INFO.phones[0].display}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
