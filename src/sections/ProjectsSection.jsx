import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Check,
  ChevronRight,
  Cpu,
  FolderKanban,
  QrCode,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS } from '@constants/projects';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { LevelProgressBar } from '@components/hud/LevelProgressBar';

const PROJECT_ICONS = {
  moneyverse: TrendingUp,
  sahara: ShieldAlert,
  pulsetag: QrCode,
  dosesure: Activity,
};

const ACCENT_STYLES = {
  green: {
    text: 'text-electric-green',
    badge: 'border-electric-green/70 bg-electric-green/12 text-electric-green',
  },
  pink: {
    text: 'text-neon-pink',
    badge: 'border-neon-pink/70 bg-neon-pink/15 text-neon-pink',
  },
  purple: {
    text: 'text-neon-purple',
    badge: 'border-neon-purple/75 bg-neon-purple/15 text-neon-purple',
  },
};

export function ProjectsSection({
  hoveredProjectId = null,
  onHoverProject,
  selectedProjectId = null,
  onSelectProject,
  inspectedProjectIds,
  onSyncAllProjects,
  onProgressChange,
}) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  const effectiveEntered = reducedMotion || hasEntered;
  const syncedCount = inspectedProjectIds.size;
  const totalCount = PROJECTS.length;

  const progress = useMemo(() => {
    const baseArrival = effectiveEntered ? 20 : 0;
    const projectScore = Math.round((syncedCount / totalCount) * 80);
    return Math.min(100, baseArrival + projectScore);
  }, [effectiveEntered, syncedCount, totalCount]);

  const isComplete = progress >= 100;

  useEffect(() => {
    onProgressChange?.(progress, isComplete);
  }, [progress, isComplete, onProgressChange]);

  // GSAP ScrollTrigger animations for LEVEL 03 unlock
  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-projects-anim]', { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '[data-projects-header]',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
            onEnter: () => setHasEntered(true),
          },
        }
      );

      gsap.fromTo(
        '[data-project-card]',
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-projects-grid]',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleOpenProject = (projectId) => {
    setHasEntered(true);
    onSelectProject?.(projectId, true);
  };

  const handleSyncAll = () => {
    setHasEntered(true);
    onSyncAllProjects?.();
  };

  const activeHoveredProject = useMemo(
    () => PROJECTS.find((p) => p.id === (hoveredProjectId ?? selectedProjectId)) ?? PROJECTS[0],
    [hoveredProjectId, selectedProjectId]
  );

  return (
    <section
      id="level-03"
      ref={sectionRef}
      aria-labelledby="level-03-heading"
      className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8 lg:px-16 xl:px-24"
    >
      {/* Subtle dark gradient preserving full readability while framing the 3D gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/45 via-void/25 to-void/90"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 lg:gap-8">
        {/* Level 03 Header */}
        <header
          data-projects-anim
          data-projects-header
          className="pointer-events-auto flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-electric-green/80 bg-electric-green/12 px-3 py-1 font-ui text-[11px] tracking-widest text-electric-green shadow-[0_0_16px_rgba(57,255,20,0.28)]">
              <FolderKanban size={13} />
              <span>STAGE 03 UNLOCKED</span>
            </span>
            <span className="font-ui text-[11px] tracking-widest text-neon-pink uppercase">
              MISSION ARCHIVE // 3D PROJECT GALLERY
            </span>
          </div>

          <h2
            id="level-03-heading"
            className="level-title-glow text-[clamp(1.35rem,3.6vw,2.55rem)] leading-tight tracking-wider"
          >
            LEVEL 03 — PROJECTS SHOWCASE
          </h2>

          <div className="flex items-center gap-2">
            <span className="h-0.5 w-16 bg-neon-pink shadow-[0_0_10px_#ff2a85]" />
            <span className="h-0.5 w-10 bg-neon-purple shadow-[0_0_10px_#9d4edd]" />
            <span className="h-px flex-1 bg-electric-green/45" />
          </div>
        </header>

        {/* Interactive 3D Holographic Gallery Viewport Window */}
        <div className="pointer-events-none relative flex h-[230px] w-full flex-col justify-between border border-neon-pink/35 bg-void/10 p-3 sm:h-[290px] lg:h-[325px]">
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-neon-pink/85" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-electric-green/85" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-neon-purple/85" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-neon-pink/85" />

          <div className="flex items-center justify-between">
            <span className="arcade-panel inline-flex items-center gap-2 px-2.5 py-1 font-ui text-[10px] text-neon-pink">
              <span className="h-2 w-2 bg-neon-pink shadow-[0_0_8px_#ff2a85]" />
              LIVE 3D HOLOGRAPHIC GALLERY
            </span>
            <span className="arcade-panel hidden px-2.5 py-1 font-ui text-[10px] text-white/75 sm:inline-flex">
              CLICK ANY FLOATING 3D CARD FOR MISSION BRIEFING
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-electric-green">
              FOCUS: {activeHoveredProject.missionCode} // {activeHoveredProject.title}
            </span>
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-white/65">
              {syncedCount}/{totalCount} MISSIONS INSPECTED
            </span>
          </div>
        </div>

        {/* 4 Interactive Project Cards Grid */}
        <div
          data-projects-grid
          className="pointer-events-auto grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {PROJECTS.map((project) => {
            const Icon = PROJECT_ICONS[project.id] ?? Cpu;
            const accentStyle = ACCENT_STYLES[project.accent] ?? ACCENT_STYLES.purple;
            const isHovered = hoveredProjectId === project.id;
            const isSelected = selectedProjectId === project.id;
            const isInspected = inspectedProjectIds.has(project.id);

            return (
              <motion.button
                key={project.id}
                type="button"
                data-projects-anim
                data-project-card
                data-synced={isInspected || isHovered || isSelected ? 'true' : 'false'}
                onMouseEnter={() => onHoverProject?.(project.id)}
                onMouseLeave={() => onHoverProject?.(null)}
                onFocus={() => onHoverProject?.(project.id)}
                onBlur={() => onHoverProject?.(null)}
                onClick={() => handleOpenProject(project.id)}
                whileHover={reducedMotion ? undefined : { y: -5, scale: 1.01 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                className={`arcade-card arcade-card--${project.accent} group flex w-full cursor-pointer flex-col justify-between gap-4 p-5 text-left sm:p-6`}
              >
                <div>
                  {/* Top Mission & Status Row */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-ui text-[10px] tracking-widest ${accentStyle.badge}`}
                    >
                      <Icon size={12} />
                      <span>
                        {project.missionCode} // {project.category}
                      </span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 font-ui text-[10px] ${
                        isInspected ? 'text-electric-green' : 'text-white/50'
                      }`}
                    >
                      {isInspected ? (
                        <>
                          <Check size={12} />
                          INSPECTED
                        </>
                      ) : (
                        <>
                          <span>OPEN</span>
                          <ChevronRight
                            size={12}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </span>
                  </div>

                  {/* Project Title & Summary */}
                  <h3
                    className={`font-display text-sm tracking-wider sm:text-base ${accentStyle.text}`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2.5 font-body text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    {project.summary}
                  </p>
                </div>

                {/* Tech Stack Chips + Footer Prompt */}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-neon-purple/45 bg-void/85 px-2 py-0.5 font-ui text-[10px] text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-ui text-[10px] text-white/60">
                    <span>{project.features.length} KEY FEATURES</span>
                    <span className={`inline-flex items-center gap-1 ${accentStyle.text}`}>
                      VIEW BRIEFING
                      <ChevronRight
                        size={12}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Reusable LEVEL 03 Completion Indicator */}
        <div className="pointer-events-auto">
          <LevelProgressBar
            levelLabel="LEVEL 03"
            unitLabel="MISSIONS"
            syncedCount={syncedCount}
            totalCount={totalCount}
            progress={progress}
            isComplete={isComplete}
            onSyncAll={handleSyncAll}
            nextLevelLabel="NEXT: LEVEL 04"
            nextLevelId="level-04"
          />
        </div>
      </div>
    </section>
  );
}
