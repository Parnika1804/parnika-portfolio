import { useEffect, useRef } from 'react';
import { Monitor, Sparkles, Wifi } from 'lucide-react';
import { useReducedMotion } from '@hooks/useReducedMotion';

const NAV_STAGES = [
  { id: 'hero', key: 'HERO', short: 'START', label: 'Jump to Hero' },
  { id: 'level-01', key: 'LEVEL_01', short: 'L1', label: 'Jump to Level 01 About Me' },
  { id: 'level-02', key: 'LEVEL_02', short: 'L2', label: 'Jump to Level 02 Skills Universe' },
  { id: 'level-03', key: 'LEVEL_03', short: 'L3', label: 'Jump to Level 03 Projects Showcase' },
  { id: 'level-04', key: 'LEVEL_04', short: 'L4', label: 'Jump to Level 04 Experience & Achievements' },
  { id: 'final-level', key: 'FINAL_LEVEL', short: 'FIN', label: 'Jump to Final Level Contact' },
];

export function GamingHud({
  pointerRef,
  crtEnabled = true,
  onToggleCrt,
  gameStarted = false,
  activeLevel = 'HERO',
  levelOneComplete = false,
  levelTwoProgress = 0,
  levelTwoComplete = false,
  levelThreeProgress = 0,
  levelThreeComplete = false,
  levelFourProgress = 0,
  levelFourComplete = false,
  finalLevelProgress = 0,
  finalLevelComplete = false,
  credits = 1,
}) {
  const coordsRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handlePointerMove = () => {
      if (!coordsRef.current || !pointerRef?.current) return;
      const nx = Math.abs(pointerRef.current.x) < 0.005 ? 0 : pointerRef.current.x;
      const ny = Math.abs(pointerRef.current.y) < 0.005 ? 0 : pointerRef.current.y;
      const xStr = `${nx >= 0 ? '+' : ''}${nx.toFixed(2)}`;
      const yStr = `${ny >= 0 ? '+' : ''}${ny.toFixed(2)}`;
      coordsRef.current.textContent = `AIM X:${xStr} Y:${yStr}`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [pointerRef, reducedMotion]);

  const handleNavigate = (sectionId) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const stageLabel =
    activeLevel === 'FINAL_LEVEL'
      ? finalLevelComplete
        ? 'FINAL LEVEL // CONTACT PORTAL [COMPLETE]'
        : 'FINAL LEVEL // CONTACT PORTAL'
      : activeLevel === 'LEVEL_04'
        ? levelFourComplete
          ? 'LEVEL 04 // EXPERIENCE & ACHIEVEMENTS [CLEARED]'
          : 'LEVEL 04 // EXPERIENCE & ACHIEVEMENTS'
        : activeLevel === 'LEVEL_03'
          ? levelThreeComplete
            ? 'LEVEL 03 // PROJECTS SHOWCASE [CLEARED]'
            : 'LEVEL 03 // PROJECTS SHOWCASE'
          : activeLevel === 'LEVEL_02'
            ? levelTwoComplete
              ? 'LEVEL 02 // SKILLS UNIVERSE [CLEARED]'
              : 'LEVEL 02 // SKILLS UNIVERSE'
            : activeLevel === 'LEVEL_01'
              ? levelOneComplete
                ? 'LEVEL 01 // ABOUT ME [CLEARED]'
                : 'LEVEL 01 // ABOUT ME'
              : gameStarted
                ? 'STAGE 01 // ENGINE ENGAGED'
                : 'STAGE 01 // NEURAL ARCADE';

  const compactStageTag =
    activeLevel === 'FINAL_LEVEL'
      ? 'FINAL'
      : activeLevel === 'LEVEL_04'
        ? 'LVL 04'
        : activeLevel === 'LEVEL_03'
          ? 'LVL 03'
          : activeLevel === 'LEVEL_02'
            ? 'LVL 02'
            : activeLevel === 'LEVEL_01'
              ? 'LVL 01'
              : 'START';

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-2.5 sm:p-4 lg:p-6">
      {/* Corner Arcade Reticle Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-neon-pink/80 sm:top-4 sm:left-4 sm:h-7 sm:w-7"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-electric-green/80 sm:top-4 sm:right-4 sm:h-7 sm:w-7"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-neon-purple/80 sm:bottom-4 sm:left-4 sm:h-7 sm:w-7"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed right-2 bottom-2 h-4 w-4 border-r-2 border-b-2 border-neon-pink/80 sm:right-4 sm:bottom-4 sm:h-7 sm:w-7"
      />

      {/* Top HUD Bar */}
      <header className="flex flex-wrap items-center justify-between gap-2 px-1.5 pt-0.5 sm:px-3">
        {/* Player Status & Energy Bar */}
        <div className="arcade-panel pointer-events-auto flex items-center gap-2.5 px-2.5 py-1.5 sm:gap-3 sm:px-4 sm:py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-electric-green shadow-[0_0_10px_#39ff14]" />
            <span className="font-display text-[9px] tracking-wider text-white sm:text-xs">
              P1 // PARNIKA
            </span>
          </div>

          <span className="border border-neon-pink/70 bg-neon-pink/15 px-1.5 py-0.5 font-ui text-[9px] text-neon-pink lg:hidden">
            {compactStageTag}
          </span>

          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="font-ui text-[10px] text-neon-pink">AI</span>
            <div className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2 ${
                    i < 5
                      ? 'bg-electric-green shadow-[0_0_6px_#39ff14]'
                      : gameStarted
                        ? 'bg-neon-pink shadow-[0_0_6px_#ff2a85]'
                        : 'bg-neon-purple/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center Stage Telemetry (Desktop) */}
        <div className="arcade-panel hidden items-center gap-2.5 px-4 py-1.5 font-ui text-[11px] text-white/90 lg:flex">
          <Sparkles size={13} className="text-neon-pink" />
          <span>{stageLabel}</span>
          {(activeLevel === 'LEVEL_02' || levelTwoProgress > 0) &&
            activeLevel !== 'LEVEL_03' &&
            activeLevel !== 'LEVEL_04' &&
            activeLevel !== 'FINAL_LEVEL' && (
              <span
                className={`border px-1.5 py-0.5 text-[10px] ${
                  levelTwoComplete
                    ? 'border-electric-green/80 bg-electric-green/15 text-electric-green'
                    : 'border-neon-pink/70 bg-neon-pink/15 text-neon-pink'
                }`}
              >
                L2:{levelTwoProgress}%
              </span>
            )}
          {(activeLevel === 'LEVEL_03' || levelThreeProgress > 0) &&
            activeLevel !== 'LEVEL_04' &&
            activeLevel !== 'FINAL_LEVEL' && (
              <span
                className={`border px-1.5 py-0.5 text-[10px] ${
                  levelThreeComplete
                    ? 'border-electric-green/80 bg-electric-green/15 text-electric-green'
                    : 'border-neon-purple/80 bg-neon-purple/20 text-neon-purple'
                }`}
              >
                L3:{levelThreeProgress}%
              </span>
            )}
          {(activeLevel === 'LEVEL_04' || levelFourProgress > 0) &&
            activeLevel !== 'FINAL_LEVEL' && (
              <span
                className={`border px-1.5 py-0.5 text-[10px] ${
                  levelFourComplete
                    ? 'border-electric-green/80 bg-electric-green/15 text-electric-green'
                    : 'border-neon-pink/75 bg-neon-pink/15 text-neon-pink'
                }`}
              >
                L4:{levelFourProgress}%
              </span>
            )}
          {(activeLevel === 'FINAL_LEVEL' || finalLevelProgress > 0) && (
            <span
              className={`border px-1.5 py-0.5 text-[10px] ${
                finalLevelComplete
                  ? 'border-electric-green/85 bg-electric-green/15 text-electric-green'
                  : 'border-neon-pink/75 bg-neon-pink/15 text-neon-pink'
              }`}
            >
              FIN:{finalLevelProgress}%
            </span>
          )}
        </div>

        {/* Right Arcade Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="arcade-panel hidden items-center gap-2 px-3 py-1.5 font-ui text-[11px] sm:flex">
            <span className="text-white/75">CREDITS</span>
            <span className="font-display text-[11px] text-electric-green">
              {String(credits).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleCrt}
            className="arcade-panel inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 font-ui text-[10px] text-white transition-colors hover:border-electric-green hover:text-electric-green sm:px-3 sm:text-[11px]"
            aria-pressed={crtEnabled}
            title="Toggle retro CRT scanline overlay"
          >
            <Monitor size={13} className={crtEnabled ? 'text-electric-green' : 'text-white/60'} />
            <span>CRT:{crtEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </header>

      {/* Bottom HUD Bar + Quick Level Warp Nav */}
      <footer className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 sm:px-3">
        <div className="arcade-panel hidden items-center gap-2 px-3 py-1.5 font-ui text-[10px] text-white/85 md:flex">
          <Wifi size={12} className="text-electric-green" />
          <span ref={coordsRef} className="tabular-nums text-electric-green">
            AIM X:+0.00 Y:+0.00
          </span>
        </div>

        {/* Quick Level Warp Navigation (Desktop, Tablet, Mobile) */}
        <nav
          aria-label="Level navigation"
          className="arcade-panel pointer-events-auto mx-auto flex items-center gap-1 px-2 py-1 sm:gap-1.5 sm:px-2.5 md:mx-0"
        >
          {NAV_STAGES.map((stage) => {
            const isCurrent = activeLevel === stage.key;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleNavigate(stage.id)}
                aria-label={stage.label}
                aria-current={isCurrent ? 'location' : undefined}
                className={`cursor-pointer border px-2 py-1 font-ui text-[10px] tracking-wider transition-all sm:px-2.5 ${
                  isCurrent
                    ? 'border-electric-green bg-electric-green/18 text-electric-green shadow-[0_0_10px_rgba(57,255,20,0.35)]'
                    : 'border-transparent text-white/75 hover:border-neon-pink/70 hover:text-white'
                }`}
              >
                {stage.short}
              </button>
            );
          })}
        </nav>

        <div className="arcade-panel hidden items-center gap-3 px-3.5 py-1.5 font-ui text-[10px] text-white/80 xl:flex">
          <span>
            <strong className="text-neon-pink">[MOUSE]</strong> PARALLAX
          </span>
          <span className="text-neon-purple/75">|</span>
          <span>
            <strong className="text-electric-green">[ENTER]</strong>{' '}
            {gameStarted ? 'STANDBY' : 'START GAME'}
          </span>
        </div>
      </footer>
    </div>
  );
}
