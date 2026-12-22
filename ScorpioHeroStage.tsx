import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export type LightingTint = 'cyan' | 'gold' | 'studio';
export type StageZoomPreset = 'standard' | 'closeup' | 'wide';

interface ScorpioHeroStageProps {
  headlightsOn: boolean;
  lightTint: LightingTint;
  zoomPreset: StageZoomPreset;
  motionEnabled: boolean;
}

const HERO_IMAGE = '/src/assets/images/hero_scorpio_classic_1797860880022.jpg';

const ZOOM_SCALE: Record<StageZoomPreset, [number, number]> = {
  wide: [0.95, 1.0],
  standard: [1.03, 1.1],
  closeup: [1.14, 1.21],
};

const TINT_GLOW: Record<
  LightingTint,
  { ambient: string; floor: string; beam: string; accent: string; secondary: string }
> = {
  cyan: {
    ambient: 'rgba(0, 213, 232, 0.2)',
    floor: 'rgba(0, 213, 232, 0.34)',
    beam: 'rgba(130, 240, 255, 0.16)',
    accent: '#00D5E8',
    secondary: '#D4AF37',
  },
  gold: {
    ambient: 'rgba(212, 175, 55, 0.22)',
    floor: 'rgba(212, 175, 55, 0.34)',
    beam: 'rgba(255, 224, 130, 0.16)',
    accent: '#D4AF37',
    secondary: '#00D5E8',
  },
  studio: {
    ambient: 'rgba(235, 244, 255, 0.15)',
    floor: 'rgba(235, 244, 255, 0.22)',
    beam: 'rgba(240, 248, 255, 0.15)',
    accent: '#E8EEF5',
    secondary: '#00D5E8',
  },
};

export default function ScorpioHeroStage({
  headlightsOn,
  lightTint,
  zoomPreset,
  motionEnabled,
}: ScorpioHeroStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 18, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 18, mass: 0.7 });

  // Interactive mouse-follow parallax layered on top of continuous auto-animation
  const mouseRotateY = useTransform(smoothX, [-1, 1], [-6, 6]);
  const mouseRotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);
  const mouseTranslateX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const mouseTranslateY = useTransform(smoothY, [-1, 1], [-12, 12]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motionEnabled || prefersReduced) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handleLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, [motionEnabled, pointerX, pointerY]);

  // Continuous multi-depth floating showroom particles + light streaks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = 64;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -0.2 - Math.random() * 0.48,
      alpha: 0.22 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      isGold: i % 3 === 0,
    }));

    let time = 0;
    const renderFrame = () => {
      time += 0.025;
      ctx.clearRect(0, 0, w, h);

      for (const p of motes) {
        if (motionEnabled && !prefersReduced) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.16;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
        }
        const twinkle = 0.72 + Math.sin(time * 2 + p.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(212, 175, 55, ${p.alpha * twinkle})`
          : `rgba(0, 213, 232, ${p.alpha * twinkle})`;
        ctx.fill();
      }

      if (motionEnabled && !prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [motionEnabled]);

  const tint = TINT_GLOW[lightTint];
  const [minScale, maxScale] = ZOOM_SCALE[zoomPreset];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505]"
      style={{ perspective: '1200px' }}
    >
      {/* Pulsing Ambient Dynamic Showroom Backdrop Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          motionEnabled
            ? { opacity: [0.65, 1, 0.72, 0.95, 0.65], scale: [1, 1.08, 0.98, 1.05, 1] }
            : { opacity: 0.8, scale: 1 }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 68% 52% at 52% 62%, ${tint.ambient} 0%, transparent 72%)`,
        }}
      />

      {/* Sweeping Overhead Studio Spotlight Cone */}
      <motion.div
        aria-hidden="true"
        animate={
          motionEnabled
            ? { x: ['-26%', '26%', '-26%'], rotate: [-8, 8, -8], opacity: [0.45, 0.75, 0.45] }
            : { x: '0%', rotate: 0, opacity: 0.4 }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[-12%] left-1/2 h-[110%] w-[52%] -translate-x-1/2 blur-3xl"
        style={{
          background: `linear-gradient(180deg, ${tint.beam} 0%, rgba(255,255,255,0.03) 45%, transparent 80%)`,
        }}
      />

      {/* Animated Mouse-Follow Wrapper */}
      <motion.div
        style={{
          rotateY: motionEnabled ? mouseRotateY : 0,
          rotateX: motionEnabled ? mouseRotateX : 0,
          x: motionEnabled ? mouseTranslateX : 0,
          y: motionEnabled ? mouseTranslateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex w-full max-w-[1460px] items-center justify-center px-0 pt-6 sm:pt-10 lg:pt-4"
      >
        {/* Continuous Cinematic Auto-Animating 3D Turntable Frame (runs even with no mouse input!) */}
        <motion.div
          animate={
            motionEnabled
              ? {
                  rotateY: [-6.5, 6.5, -6.5],
                  rotateX: [1.6, -1.6, 1.6],
                  y: [0, -10, 0, -6, 0],
                  scale: [minScale, maxScale, minScale],
                }
              : { rotateY: 0, rotateX: 0, y: 0, scale: minScale }
          }
          transition={
            motionEnabled
              ? {
                  rotateY: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
                  rotateX: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
                  y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
                  scale: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
                }
              : { duration: 0.5 }
          }
          style={{ transformStyle: 'preserve-3d' }}
          className="relative aspect-[16/9] w-full will-change-transform"
        >
          {/* Main Scorpio Classic Photorealistic Showroom Image */}
          <img
            src={HERO_IMAGE}
            alt="Black Mahindra Scorpio Classic animated 3D showroom at Mahadev Car Rental Jodhpur"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain select-none"
            draggable={false}
          />

          {/* Continuous Rotating Glowing Floor Ring Aura (simulating live spinning turntable!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[75%] h-[28%] w-[84%] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
            style={{
              transform: 'rotateX(74deg)',
              mixBlendMode: 'screen',
            }}
          >
            <motion.div
              animate={motionEnabled ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="h-full w-full rounded-full"
              style={{
                background: `conic-gradient(from 0deg, transparent 0deg, ${tint.accent} 45deg, transparent 95deg, transparent 180deg, ${tint.secondary} 225deg, transparent 275deg)`,
                maskImage: 'radial-gradient(closest-side, transparent 84%, black 93%, black 97%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(closest-side, transparent 84%, black 93%, black 97%, transparent 100%)',
                opacity: 0.85,
              }}
            />
          </div>

          {/* Subtle Dynamic Specular Light Sweep Gliding Across Glossy Black Body */}
          <motion.div
            aria-hidden="true"
            animate={
              motionEnabled
                ? { x: ['-120%', '220%'], opacity: [0, 0.36, 0] }
                : { x: '-120%', opacity: 0 }
            }
            transition={{
              duration: 4.8,
              repeat: Infinity,
              repeatDelay: 2.2,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="pointer-events-none absolute inset-y-[16%] left-0 w-[34%] skew-x-[-20deg] blur-xl"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 45%, rgba(0,213,232,0.24) 60%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Breathing Floor Glow Under the SUV */}
          <motion.div
            aria-hidden="true"
            animate={
              motionEnabled ? { opacity: [0.55, 0.95, 0.55], scaleX: [0.95, 1.06, 0.95] } : { opacity: 0.65 }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-[12%] bottom-[12%] h-[22%] rounded-full blur-2xl"
            style={{
              background: `radial-gradient(ellipse at center, ${tint.floor} 0%, transparent 72%)`,
              mixBlendMode: 'screen',
            }}
          />

          {/* Live Animated Headlight Glows & Forward Beam Rays (locked to exact 16:9 image coords) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{ opacity: headlightsOn ? 1 : 0 }}
          >
            {/* Driver-side (viewer left) headlamp pulsing bloom */}
            <motion.div
              animate={
                motionEnabled
                  ? { opacity: [0.7, 1, 0.78, 0.96, 0.7], scale: [0.92, 1.18, 0.98, 1.12, 0.92] }
                  : { opacity: 0.9, scale: 1 }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
              style={{
                left: '49.5%',
                top: '47.5%',
                width: '11%',
                height: '13%',
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(155,240,255,0.52) 34%, transparent 72%)',
                mixBlendMode: 'screen',
              }}
            />

            {/* Passenger-side (viewer right) headlamp pulsing bloom */}
            <motion.div
              animate={
                motionEnabled
                  ? { opacity: [0.7, 1, 0.78, 0.96, 0.7], scale: [0.92, 1.18, 0.98, 1.12, 0.92] }
                  : { opacity: 0.9, scale: 1 }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
              style={{
                left: '71.8%',
                top: '46.8%',
                width: '8.5%',
                height: '11%',
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.88) 0%, rgba(155,240,255,0.48) 34%, transparent 72%)',
                mixBlendMode: 'screen',
              }}
            />

            {/* Sweeping Soft Volumetric Headlight Beam Haze */}
            <motion.div
              animate={
                motionEnabled
                  ? { opacity: [0.4, 0.85, 0.45], scale: [0.96, 1.06, 0.96] }
                  : { opacity: 0.55 }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -translate-x-1/2 rounded-full blur-2xl"
              style={{
                left: '61%',
                top: '61%',
                width: '48%',
                height: '20%',
                background:
                  'radial-gradient(ellipse at center, rgba(195,245,255,0.28) 0%, transparent 70%)',
                mixBlendMode: 'screen',
              }}
            />
          </div>

          {/* Seamless edge feather blending cleanly into #050505 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: 'inset 0 0 96px 46px #050505',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Continuous Floating Showroom Particles Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-85"
      />
    </div>
  );
}
