import { useRef, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Car, Users } from 'lucide-react';
import {
  FLEET_VEHICLES,
  type CarCategoryFilter,
  type CarVehicle,
} from '../data/fleetData';

interface FleetSectionProps {
  onSelectCarForBooking: (carName: string) => void;
  onViewCarDetails: (car: CarVehicle) => void;
}

const FILTERS: CarCategoryFilter[] = ['All Cars', 'SUV', 'Premium', 'Luxury'];

function TiltCarCard({
  car,
  onBook,
  onDetails,
}: {
  car: CarVehicle;
  onBook: (name: string) => void;
  onDetails: (car: CarVehicle) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="showroom-card-surface group flex h-full flex-col rounded-sm p-3.5"
      >
        {/* Automotive Photography Frame */}
        <div
          onClick={() => onDetails(car)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onDetails(car);
            }
          }}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-sm bg-[#0b0c0e]"
        >
          {!imgError ? (
            <img
              src={car.image}
              alt={`${car.name} rental in Jodhpur`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14161b] to-[#08090b] p-4 text-center">
              <Car className="mb-2 h-8 w-8 text-[#00D5E8]/70" />
              <span className="font-display text-lg tracking-wider text-white/80">
                {car.name}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
        </div>

        {/* Unboxed Clean Card Metadata & Copy */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold tracking-[0.06em] text-white uppercase">
              {car.brand}
            </h3>
            <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#00D5E8] uppercase">
              {car.modelHighlight}
            </span>
          </div>

          <p className="mt-1.5 flex items-center gap-2 text-xs text-[#A0A0A0]">
            <span>{car.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
              {car.seating}
            </span>
            <span aria-hidden="true">·</span>
            <span>{car.priceLabel}</span>
          </p>

          <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-[#A0A0A0]">
            {car.shortDescription}
          </p>

          <div className="mt-5 flex items-center gap-2.5 pt-3 border-t border-white/8">
            <button
              type="button"
              onClick={() => onBook(car.name)}
              className="showroom-cyan-btn flex h-10 flex-1 items-center justify-center rounded-sm text-xs font-semibold tracking-[0.12em] text-white uppercase whitespace-nowrap"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => onDetails(car)}
              className="flex h-10 items-center justify-center gap-1 rounded-sm border border-white/15 bg-[#121215] px-3.5 text-xs font-medium tracking-wide text-white/90 whitespace-nowrap transition-colors hover:border-[#D4AF37]/60 hover:text-[#F6E299]"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FleetSection({
  onSelectCarForBooking,
  onViewCarDetails,
}: FleetSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CarCategoryFilter>('All Cars');

  const filteredCars =
    activeFilter === 'All Cars'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((car) => car.category === activeFilter);

  return (
    <section id="our-cars" className="relative bg-[#050505] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header echoing the reference layout */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
              Our Models
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl text-balance">
              Our Car Collection
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0]">
            Self-drive or chauffeur-driven vehicles prepared in Jodhpur. Pick your preferred model and confirm availability directly on WhatsApp for transparent daily rates.
          </p>
        </div>

        {/* Interactive Category Filter Bar (cyan active highlight matching reference) */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter cars by category"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`h-10 rounded-sm px-5 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#00D5E8] text-[#050505] shadow-[0_0_24px_rgba(0,213,232,0.3)]'
                    : 'border border-white/12 bg-[#101010] text-[#A0A0A0] hover:border-[#00D5E8]/50 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Animated Responsive Fleet Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <TiltCarCard
                key={car.id}
                car={car}
                onBook={onSelectCarForBooking}
                onDetails={onViewCarDetails}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
