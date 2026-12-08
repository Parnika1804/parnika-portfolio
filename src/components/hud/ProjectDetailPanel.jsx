import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '@constants/projects';
import { useReducedMotion } from '@hooks/useReducedMotion';

const ACCENT_MAP = {
  green: {
    border: 'border-electric-green/85 shadow-[0_0_34px_rgba(57,255,20,0.3)]',
    text: 'text-electric-green',
    badge: 'border-electric-green/70 bg-electric-green/12 text-electric-green',
    bullet: 'bg-electric-green shadow-[0_0_8px_#39ff14]',
  },
  pink: {
    border: 'border-neon-pink/85 shadow-[0_0_34px_rgba(255,42,133,0.35)]',
    text: 'text-neon-pink',
    badge: 'border-neon-pink/70 bg-neon-pink/15 text-neon-pink',
    bullet: 'bg-neon-pink shadow-[0_0_8px_#ff2a85]',
  },
  purple: {
    border: 'border-neon-purple/90 shadow-[0_0_34px_rgba(157,78,221,0.4)]',
    text: 'text-neon-purple',
    badge: 'border-neon-purple/75 bg-neon-purple/15 text-neon-purple',
    bullet: 'bg-neon-purple shadow-[0_0_8px_#9d4edd]',
  },
};

export function ProjectDetailPanel({ project, isOpen, onClose, onSelectProject }) {
  const reducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : 0;
  const accent = ACCENT_MAP[project?.accent] ?? ACCENT_MAP.purple;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
        onSelectProject?.(PROJECTS[prevIdx].id, true);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (currentIdx + 1) % PROJECTS.length;
        onSelectProject?.(PROJECTS[nextIdx].id, true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [currentIdx, isOpen, onClose, onSelectProject]);

  const handleStep = (direction) => {
    const nextIdx = (currentIdx + direction + PROJECTS.length) % PROJECTS.length;
    onSelectProject?.(PROJECTS[nextIdx].id, true);
  };

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-center justify-center bg-void/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <motion.div
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className={`arcade-panel relative flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden ${accent.border}`}
          >
            {/* Header Strip */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-void/70 px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-widest ${accent.badge}`}
                  >
                    <Sparkles size={11} />
                    {project.missionCode} // {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-ui text-[10px] text-electric-green">
                    <Check size={11} />
                    BRIEFING SYNCED
                  </span>
                </div>

                <h3
                  id="project-detail-title"
                  className={`mt-2.5 font-display text-base tracking-wider sm:text-xl ${accent.text}`}
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center border border-neon-purple/70 bg-void/85 p-2 text-white/85 transition-colors hover:border-neon-pink hover:text-neon-pink"
                aria-label="Close project briefing"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Mission Content */}
            <div className="flex flex-col gap-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Description */}
              <div>
                <h4 className="mb-2 flex items-center gap-2 font-ui text-[11px] tracking-widest text-white/75 uppercase">
                  <Layers size={12} className="text-neon-pink" />
                  MISSION OVERVIEW
                </h4>
                <p className="font-body text-xs leading-relaxed text-white/90 sm:text-sm">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-2.5 flex items-center gap-2 font-ui text-[11px] tracking-widest text-white/75 uppercase">
                  <Code2 size={12} className="text-electric-green" />
                  TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-neon-purple/60 bg-void/85 px-2.5 py-1 font-ui text-[11px] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="mb-2.5 font-ui text-[11px] tracking-widest text-white/75 uppercase">
                  KEY FEATURES
                </h4>
                <ul className="flex flex-col gap-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 border border-white/10 bg-void/65 px-3 py-2 font-body text-xs leading-relaxed text-white/85"
                    >
                      <span className={`mt-1.5 h-2 w-2 shrink-0 ${accent.bullet}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* GitHub & Live Demo Links (only rendered as active links when configured) */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-electric-green bg-electric-green/12 px-4 py-2 font-ui text-xs text-electric-green transition-all hover:bg-electric-green hover:text-void hover:shadow-[0_0_18px_rgba(57,255,20,0.5)]"
                  >
                    <Code2 size={14} />
                    <span>VIEW GITHUB</span>
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 border border-white/20 bg-void/80 px-3.5 py-2 font-ui text-[11px] text-white/70">
                    <Lock size={12} className="text-neon-purple" />
                    <span>GITHUB: LINK AVAILABLE ON REQUEST</span>
                  </span>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-neon-pink bg-neon-pink/15 px-4 py-2 font-ui text-xs text-neon-pink transition-all hover:bg-neon-pink hover:text-white hover:shadow-[0_0_18px_rgba(255,42,133,0.55)]"
                  >
                    <ExternalLink size={14} />
                    <span>LIVE DEMO</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 border border-white/20 bg-void/80 px-3.5 py-2 font-ui text-[11px] text-white/70">
                    <Lock size={12} className="text-neon-pink" />
                    <span>LIVE DEMO: COMING SOON</span>
                  </span>
                )}
              </div>
            </div>

            {/* Footer Mission Switcher */}
            <div className="flex items-center justify-between border-t border-white/10 bg-void/75 px-5 py-3 sm:px-6">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-neon-purple/60 bg-void/80 px-3 py-1.5 font-ui text-[11px] text-white/85 transition-colors hover:border-electric-green hover:text-electric-green"
              >
                <ChevronLeft size={14} />
                <span>PREV</span>
              </button>

              <span className="font-ui text-[11px] text-white/75">
                {String(currentIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-neon-purple/60 bg-void/80 px-3 py-1.5 font-ui text-[11px] text-white/85 transition-colors hover:border-neon-pink hover:text-neon-pink"
              >
                <span>NEXT</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
