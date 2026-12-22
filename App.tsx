import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FleetSection from './components/FleetSection';
import CarDetailModal from './components/CarDetailModal';
import ServicesAndWhySection from './components/ServicesAndWhySection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import GallerySection from './components/GallerySection';
import FaqAndContactSection from './components/FaqAndContactSection';
import Footer from './components/Footer';
import type { CarVehicle } from './data/fleetData';

export default function App() {
  const [selectedCarForBooking, setSelectedCarForBooking] = useState<string>(
    'Mahindra Scorpio'
  );
  const [modalCar, setModalCar] = useState<CarVehicle | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 620);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCarForBooking = (carName: string) => {
    setSelectedCarForBooking(carName);
    scrollToSection('booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white">
        {/* Crisp Minimal Showroom Boot Reveal */}
        {showIntro && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-500"
          >
            <p className="font-display text-3xl font-bold tracking-[0.2em] text-white uppercase sm:text-4xl">
              MAHADEV CAR RENTAL
            </p>
            <div className="mt-3 h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-full origin-left bg-gradient-to-r from-[#00D5E8] to-[#D4AF37]" />
            </div>
          </div>
        )}

        <Navbar onBookNow={() => scrollToSection('booking')} />

        <main>
          <HeroSection
            onExploreCars={() => scrollToSection('our-cars')}
            onBookRide={() => scrollToSection('booking')}
          />

          <FleetSection
            onSelectCarForBooking={handleSelectCarForBooking}
            onViewCarDetails={(car) => setModalCar(car)}
          />

          <ServicesAndWhySection />

          <AboutSection onBookNow={() => scrollToSection('booking')} />

          <BookingSection preselectedCar={selectedCarForBooking} />

          <GallerySection />

          <FaqAndContactSection />
        </main>

        <Footer />

        <CarDetailModal
          car={modalCar}
          onClose={() => setModalCar(null)}
          onBookCar={handleSelectCarForBooking}
        />
      </div>
    </MotionConfig>
  );
}
