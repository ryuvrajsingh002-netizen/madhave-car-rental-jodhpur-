import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Lightbulb,
  LightbulbOff,
  Pause,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import ScorpioHeroStage, {
  type LightingTint,
  type StageZoomPreset,
} from './ScorpioHeroStage';
import { BUSINESS_INFO } from '../data/fleetData';

interface HeroSectionProps {
  onExploreCars: () => void;
  onBookRide: () => void;
}

const ZOOM_OPTIONS: { id: StageZoomPreset; label: string }[] = [
  { id: 'wide', label: 'Wide' },
  { id: 'standard', label: 'Standard' },
  { id: 'closeup', label: 'Close-Up' },
];

const LIGHTING_OPTIONS: { id: LightingTint; label: string; swatch: string }[] = [
  { id: 'cyan', label: 'Showroom Cyan', swatch: '#00D5E8' },
  { id: 'gold', label: 'Royal Gold', swatch: '#D4AF37' },
  { id: 'studio', label: 'Studio White', swatch: '#E8EEF5' },
];

export default function HeroSection({ onExploreCars, onBookRide }: HeroSectionProps) {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [lightTint, setLightTint] = useState<LightingTint>('cyan');
  const [zoomPreset, setZoomPreset] = useState<StageZoomPreset>('standard');
  const [dockOpen, setDockOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-16 lg:pt-[74px]"
    >
      {/* Interactive 3D-Perspective Scorpio Classic Showroom Stage */}
      <div className="absolute inset-0 z-0">
        <ScorpioHeroStage
          headlightsOn={headlightsOn}
          lightTint={lightTint}
          zoomPreset={zoomPreset}
          motionEnabled={motionEnabled}
        />
      </div>

      {/* Measured Cinematic Vignette Scrims for Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(5,5,5,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-[#050505]/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-52 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent"
      />

      {/* Split Editorial Showroom Display Typography framing the Scorpio Classic */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Top Typographic Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
              Jodhpur, Rajasthan · {BUSINESS_INFO.tagline}
            </p>
            <h1 className="font-display chrome-display-text text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.88] font-extrabold tracking-[0.02em] text-balance">
              DRIVE YOUR DREAM.
            </h1>
          </div>

          <div className="max-w-xs md:text-right">
            <p className="text-sm font-medium leading-relaxed text-white/90 sm:text-base">
              Experience Premium Car Rentals in Jodhpur.
            </p>
            <p className="mt-1 text-xs tracking-wide text-[#A0A0A0]">
              Self Drive · Chauffeur Driven · Luxury &amp; SUV Fleet
            </p>
          </div>
        </motion.div>

        {/* Unobstructed Central Viewport Window for the Black Mahindra Scorpio Classic */}
        <div className="min-h-[38vh] w-full flex-1 sm:min-h-[44vh]" aria-hidden="true" />

        {/* Bottom CTA & Compact Collapsible Showroom Control Dock */}
        <div className="pointer-events-auto flex flex-col gap-5 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onExploreCars}
              className="showroom-cyan-btn h-12 rounded-sm px-7 text-xs font-semibold tracking-[0.16em] text-white uppercase whitespace-nowrap"
            >
              Explore Our Cars
            </button>
            <button
              type="button"
              onClick={onBookRide}
              className="showroom-gold-btn h-12 rounded-sm px-7 text-xs font-semibold tracking-[0.16em] text-[#F6E299] uppercase whitespace-nowrap"
            >
              Book Your Ride
            </button>
          </motion.div>

          {/* Compact Collapsible Showroom Controls */}
          <div className="flex flex-col items-start lg:items-end">
            <p className="mb-1.5 text-[11px] font-medium tracking-[0.16em] text-[#A0A0A0] uppercase">
              Featured · <span className="text-white">Mahindra Scorpio Classic</span>
            </p>
            <button
              type="button"
              onClick={() => setDockOpen((prev) => !prev)}
              className="flex h-9 items-center gap-2 rounded-sm border border-white/15 bg-[#0e1013]/92 px-3.5 text-[11px] font-medium tracking-[0.12em] text-white/85 uppercase transition-colors hover:border-[#00D5E8]/60 hover:text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#00D5E8]" />
              <span>Showroom Controls</span>
              {dockOpen ? (
                <ChevronDown className="h-3.5 w-3.5 text-[#A0A0A0]" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5 text-[#A0A0A0]" />
              )}
            </button>

            {dockOpen && (
              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-sm border border-white/12 bg-[#0c0d10]/96 p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.75)]">
                {/* Zoom Angles */}
                <div className="flex items-center gap-1 border-r border-white/10 pr-2">
                  {ZOOM_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setZoomPreset(opt.id)}
                      className={`h-8 rounded-sm px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        zoomPreset === opt.id
                          ? 'bg-[#00D5E8] text-[#050505]'
                          : 'bg-white/5 text-[#A0A0A0] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Showroom Ambient Light Tint */}
                <div className="flex items-center gap-1.5 border-r border-white/10 pr-2">
                  {LIGHTING_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLightTint(opt.id)}
                      title={opt.label}
                      aria-label={`Lighting tint ${opt.label}`}
                      className={`h-6 w-6 rounded-full border transition-transform ${
                        lightTint === opt.id
                          ? 'scale-110 border-white ring-1 ring-white/80'
                          : 'border-white/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: opt.swatch }}
                    />
                  ))}
                </div>

                {/* Headlight & 3D Parallax Toggles */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHeadlightsOn((prev) => !prev)}
                    className={`flex h-8 items-center gap-1.5 rounded-sm px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      headlightsOn
                        ? 'bg-[#D4AF37]/20 text-[#F6E299] border border-[#D4AF37]/50'
                        : 'bg-white/5 text-[#A0A0A0] border border-white/10'
                    }`}
                  >
                    {headlightsOn ? (
                      <Lightbulb className="h-3.5 w-3.5" />
                    ) : (
                      <LightbulbOff className="h-3.5 w-3.5" />
                    )}
                    Lights
                  </button>

                  <button
                    type="button"
                    onClick={() => setMotionEnabled((prev) => !prev)}
                    className={`flex h-8 items-center gap-1.5 rounded-sm px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      motionEnabled
                        ? 'bg-[#00D5E8]/15 text-[#00D5E8] border border-[#00D5E8]/45'
                        : 'bg-white/5 text-[#A0A0A0] border border-white/10'
                    }`}
                  >
                    {motionEnabled ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                    {motionEnabled ? 'Animation On' : 'Paused'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reference-inspired Center Alloy Wheel Scroll Anchor */}
      <a
        href="#our-cars"
        aria-label="Scroll to Our Car Collection"
        className="group relative z-20 mx-auto -mb-1 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#090a0c] shadow-[0_0_24px_rgba(0,213,232,0.2)] transition-transform duration-200 hover:scale-105 hover:border-[#00D5E8]"
      >
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9 text-white/85 transition-transform duration-700 group-hover:rotate-90 group-hover:text-[#00D5E8]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" opacity="0.65" />
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          <circle cx="24" cy="24" r="4" stroke="#D4AF37" strokeWidth="2" />
          <path
            d="M24 4v14M24 30v14M4 24h14M30 24h14M10 10l9 9M29 29l9 9M38 10l-9 9M19 29l-9 9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </a>
    </section>
  );
}
