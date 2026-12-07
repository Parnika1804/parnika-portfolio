import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const BOOT_STEPS = [
  'INIT NEURAL_ENGINE...',
  'MOUNTING 3D VOXEL AVATAR...',
  'CALIBRATING CRT PHOSPHOR...',
  'PLAYER 1 READY',
];

export function ArcadeLoader({ isReady = false }) {
  const [progress, setProgress] = useState(18);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (isReady) return Math.min(100, prev + 26);
        return Math.min(86, prev + 12);
      });
    }, 90);

    return () => clearInterval(interval);
  }, [isReady]);

  useEffect(() => {
    if (progress < 100) return undefined;
    const timeout = setTimeout(() => setVisible(false), 240);
    return () => clearTimeout(timeout);
  }, [progress]);

  // Safety timeout so loader never blocks on slow/non-WebGL devices
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      setProgress(100);
    }, 1800);
    return () => clearTimeout(fallbackTimeout);
  }, []);

  const stepIndex = Math.min(
    BOOT_STEPS.length - 1,
    Math.floor((progress / 100) * BOOT_STEPS.length)
  );
  const filledBlocks = Math.round((progress / 100) * 12);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="arcade-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void px-6"
          role="status"
          aria-live="polite"
        >
          <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />

          <div className="arcade-panel relative flex w-full max-w-md flex-col items-center gap-5 px-6 py-8 text-center">
            <div className="inline-flex items-center gap-2 font-ui text-xs text-electric-green">
              <Cpu size={15} className="animate-pulse" />
              <span>PARNIKA_OS // BOOT SEQUENCE</span>
            </div>

            <p className="font-display text-lg tracking-wider text-neon-pink drop-shadow-[0_0_12px_rgba(255,42,133,0.7)] sm:text-xl">
              LOADING WORLD
            </p>

            {/* Segmented retro pixel progress bar */}
            <div className="grid w-full grid-cols-12 gap-1 border-2 border-neon-purple/80 bg-void/90 p-1.5">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-3.5 transition-colors duration-100 ${
                    idx < filledBlocks
                      ? idx % 3 === 0
                        ? 'bg-neon-pink shadow-[0_0_8px_#ff2a85]'
                        : 'bg-electric-green shadow-[0_0_8px_#39ff14]'
                      : 'bg-elevated'
                  }`}
                />
              ))}
            </div>

            <div className="flex w-full items-center justify-between font-ui text-[11px] text-white/75">
              <span>{BOOT_STEPS[stepIndex]}</span>
              <span className="text-electric-green">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
