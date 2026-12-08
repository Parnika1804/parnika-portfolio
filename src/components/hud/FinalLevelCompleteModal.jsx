import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import { CONTACT_CONFIG } from '@constants/contact';
import { useReducedMotion } from '@hooks/useReducedMotion';

export function FinalLevelCompleteModal({
  isOpen,
  onClose,
  onReplay,
  levelsSummary = [],
  credits = 1,
}) {
  const reducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const clearedCount = levelsSummary.filter((lvl) => lvl.cleared).length;
  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    CONTACT_CONFIG.defaultSubject
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="final-victory-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="final-victory-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="arcade-panel relative flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden border-electric-green/90 shadow-[0_0_46px_rgba(57,255,20,0.35)]"
          >
            {/* Top Victory Banner */}
            <div className="flex items-start justify-between gap-3 border-b border-electric-green/35 bg-electric-green/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-electric-green bg-void/85 text-electric-green shadow-[0_0_16px_rgba(57,255,20,0.5)]">
                  <Trophy size={20} />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 font-ui text-[10px] tracking-widest text-neon-pink uppercase">
                    <Sparkles size={11} />
                    MISSION ACCOMPLISHED
                  </span>
                  <h3
                    id="final-victory-title"
                    className="mt-1 font-display text-sm tracking-wider text-electric-green drop-shadow-[0_0_12px_rgba(57,255,20,0.6)] sm:text-base"
                  >
                    FINAL LEVEL COMPLETE ★
                  </h3>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center border border-neon-purple/70 bg-void/85 p-2 text-white/85 transition-colors hover:border-neon-pink hover:text-neon-pink"
                aria-label="Close victory screen"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scoreboard Content */}
            <div className="flex flex-col gap-5 overflow-y-auto px-5 py-5 sm:px-6">
              <p className="font-body text-xs leading-relaxed text-white/90 sm:text-sm">
                Thanks for exploring <strong className="text-neon-pink">Parnika Nagpal&apos;s</strong>{' '}
                3D retro-arcade portfolio! Every portal channel is live—reach out anytime to
                collaborate on AI/ML systems, full-stack builds, or upcoming opportunities.
              </p>

              {/* Run Summary Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-electric-green/45 bg-void/80 px-3.5 py-2.5">
                  <p className="font-ui text-[10px] text-white/75">STAGES CLEARED</p>
                  <p className="mt-1 font-display text-sm text-electric-green">
                    {clearedCount} / {levelsSummary.length}
                  </p>
                </div>
                <div className="border border-neon-pink/45 bg-void/80 px-3.5 py-2.5">
                  <p className="font-ui text-[10px] text-white/75">ARCADE CREDITS</p>
                  <p className="mt-1 font-display text-sm text-neon-pink">
                    {String(credits).padStart(2, '0')}
                  </p>
                </div>
              </div>

              {/* Per-Level Scoreboard */}
              <ul className="flex flex-col gap-2">
                {levelsSummary.map((lvl) => (
                  <li
                    key={lvl.code}
                    className="flex items-center justify-between gap-2 border border-white/10 bg-void/75 px-3.5 py-2"
                  >
                    <span className="font-ui text-[11px] text-white/90">
                      <strong className="text-neon-purple">{lvl.code}</strong> — {lvl.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-ui text-[10px] ${
                        lvl.cleared ? 'text-electric-green' : 'text-white/70'
                      }`}
                    >
                      <CheckCircle2 size={12} />
                      {lvl.cleared ? 'CLEARED' : 'EXPLORED'}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Victory Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <a
                  href={mailtoHref}
                  className="arcade-start-btn arcade-start-btn--active inline-flex items-center gap-2 px-5 py-3 text-[11px] tracking-wider uppercase"
                >
                  <Mail size={14} />
                  <span>SEND EMAIL</span>
                </a>

                <button
                  type="button"
                  onClick={onReplay}
                  className="inline-flex cursor-pointer items-center gap-2 border-2 border-neon-pink/80 bg-neon-pink/15 px-4 py-2.5 font-ui text-xs text-neon-pink transition-all hover:bg-neon-pink hover:text-white hover:shadow-[0_0_18px_rgba(255,42,133,0.55)]"
                >
                  <RotateCcw size={14} />
                  <span>REPLAY FROM START</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
