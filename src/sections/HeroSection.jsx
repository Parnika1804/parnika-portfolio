import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Gamepad2, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';

const TITLE_LETTERS = 'PARNIKA'.split('');

const QUICK_BADGES = [
  { icon: Brain, label: 'AI & ML', accent: 'text-electric-green border-electric-green/50' },
  { icon: Cpu, label: 'CSE CORE', accent: 'text-neon-pink border-neon-pink/50' },
  { icon: Sparkles, label: '3D INTERACTIVE', accent: 'text-neon-purple border-neon-purple/60' },
];

export function HeroSection({
  isReady = false,
  gameStarted = false,
  onStartGame,
  parallaxX,
  parallaxY,
}) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Choreographed GSAP entrance once the 3D scene is ready
  useEffect(() => {
    if (!isReady || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-hero-anim]', { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '[data-hero-badge]',
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.45 }
      )
        .fromTo(
          '[data-hero-char]',
          { opacity: 0, y: 26, scale: 0.85 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.52,
            stagger: 0.055,
            ease: 'back.out(1.7)',
          },
          '-=0.22'
        )
        .fromTo(
          '[data-hero-sub]',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.2'
        )
        .fromTo(
          '[data-hero-cta]',
          { opacity: 0, y: 18, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45 },
          '-=0.2'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [isReady, reducedMotion]);

  // Allow pressing Enter to trigger START GAME only while at Hero and not typing or in a dialog
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Enter') return;
      if (window.scrollY > window.innerHeight * 0.6) return;
      if (document.querySelector('[role="dialog"]')) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      onStartGame?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStartGame]);

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Hero"
      className="pointer-events-none relative flex min-h-[100dvh] w-full items-end justify-center px-4 pt-24 pb-24 sm:px-8 md:items-center md:justify-start md:pt-20 md:pb-20 lg:px-16 xl:px-24"
    >
      <motion.div
        style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
        className="pointer-events-auto relative z-10 flex w-full max-w-xl flex-col items-center text-center md:items-start md:text-left lg:max-w-2xl"
      >
        {/* Top Arcade Insert-Coin / Player Badge */}
        <div
          data-hero-anim
          data-hero-badge
          className="arcade-panel mb-5 inline-flex items-center gap-2.5 px-3.5 py-1.5 font-ui text-[11px] tracking-widest text-electric-green uppercase sm:text-xs"
        >
          <span className="h-2 w-2 bg-neon-pink shadow-[0_0_8px_#ff2a85]" />
          <span>INSERT COIN // PLAYER 01 SELECT</span>
        </div>

        {/* Large Animated Pixel-Style Title: PARNIKA */}
        <h1 className="hero-pixel-title mb-5 select-none text-[clamp(1.85rem,7.2vw,4.75rem)] leading-[1.12] tracking-[0.06em]">
          {TITLE_LETTERS.map((char, index) => (
            <span
              key={`${char}-${index}`}
              data-hero-anim
              data-hero-char
              className="hero-pixel-title-char"
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle: CSE | AI & ML ENGINEER */}
        <div
          data-hero-anim
          data-hero-sub
          className="arcade-panel mb-6 inline-flex flex-wrap items-center justify-center gap-2 border-neon-pink/70 px-4 py-2.5 md:justify-start"
        >
          <span className="font-ui text-xs font-bold tracking-[0.16em] text-white sm:text-sm lg:text-base">
            CSE
          </span>
          <span className="font-display text-xs text-electric-green sm:text-sm">|</span>
          <span className="font-ui text-xs font-bold tracking-[0.14em] text-neon-pink drop-shadow-[0_0_10px_rgba(255,42,133,0.75)] sm:text-sm lg:text-base">
            AI &amp; ML ENGINEER
          </span>
          <span
            aria-hidden="true"
            className="arcade-blink ml-1 inline-block h-4 w-2 bg-electric-green shadow-[0_0_8px_#39ff14]"
          />
        </div>

        {/* Compact Skill/Class Chips */}
        <div
          data-hero-anim
          data-hero-sub
          className="mb-8 flex flex-wrap items-center justify-center gap-2 md:justify-start"
        >
          {QUICK_BADGES.map(({ icon: Icon, label, accent }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 border bg-void/75 px-2.5 py-1 font-ui text-[10px] tracking-wider sm:text-[11px] ${accent}`}
            >
              <Icon size={12} />
              {label}
            </span>
          ))}
        </div>

        {/* Interactive START GAME Button + Arcade Launch Feedback */}
        <div
          data-hero-anim
          data-hero-cta
          className="flex flex-col items-center gap-4 sm:flex-row md:items-center"
        >
          <motion.button
            type="button"
            onClick={onStartGame}
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            className={`arcade-start-btn inline-flex cursor-pointer items-center gap-3 px-7 py-4 text-xs tracking-[0.12em] uppercase sm:px-9 sm:py-4.5 sm:text-sm ${
              gameStarted ? 'arcade-start-btn--active' : ''
            }`}
          >
            {gameStarted ? (
              <>
                <Zap size={18} strokeWidth={2.5} />
                <span>GAME ACTIVE</span>
              </>
            ) : (
              <>
                <Gamepad2 size={18} strokeWidth={2.25} />
                <span>START GAME</span>
              </>
            )}
          </motion.button>

          {gameStarted && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="arcade-panel flex items-center gap-3 border-electric-green/70 px-3.5 py-2.5 text-left"
            >
              <div>
                <p className="font-display text-[10px] text-electric-green">
                  WORLD INITIALIZED
                </p>
                <p className="font-ui text-[10px] text-white/80">
                  ALL LEVELS UNLOCKED • SCROLL TO EXPLORE
                </p>
              </div>
              <button
                type="button"
                onClick={onStartGame}
                className="inline-flex cursor-pointer items-center justify-center border border-neon-purple/70 bg-void/80 p-1.5 text-white/80 transition-colors hover:border-neon-pink hover:text-neon-pink"
                title="Reset camera to standby"
                aria-label="Reset camera to standby"
              >
                <RotateCcw size={13} />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
