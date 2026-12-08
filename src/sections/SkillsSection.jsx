import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Globe,
  Orbit,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { ALL_SKILLS, SKILL_CATEGORIES } from '@constants/skills';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { LevelProgressBar } from '@components/hud/LevelProgressBar';

const CATEGORY_ICONS = {
  programming: Code2,
  'ai-ml': Brain,
  'web-dev': Globe,
  tools: Wrench,
};

const ACCENT_STYLES = {
  pink: {
    text: 'text-neon-pink',
    badge: 'border-neon-pink/70 bg-neon-pink/15 text-neon-pink',
    dot: 'bg-neon-pink shadow-[0_0_8px_#ff2a85]',
  },
  green: {
    text: 'text-electric-green',
    badge: 'border-electric-green/70 bg-electric-green/12 text-electric-green',
    dot: 'bg-electric-green shadow-[0_0_8px_#39ff14]',
  },
  purple: {
    text: 'text-neon-purple',
    badge: 'border-neon-purple/75 bg-neon-purple/15 text-neon-purple',
    dot: 'bg-neon-purple shadow-[0_0_8px_#9d4edd]',
  },
};

export function SkillsSection({
  activeCategory = 'all',
  onCategoryChange,
  hoveredSkillId = null,
  onHoverSkill,
  selectedSkillId = 'python',
  onSelectSkill,
  inspectedSkillIds,
  onSyncAllSkills,
  onProgressChange,
}) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  const effectiveEntered = reducedMotion || hasEntered;
  const syncedCount = inspectedSkillIds.size;
  const totalCount = ALL_SKILLS.length;

  const progress = useMemo(() => {
    const baseArrival = effectiveEntered ? 20 : 0;
    const skillScore = Math.round((syncedCount / totalCount) * 80);
    return Math.min(100, baseArrival + skillScore);
  }, [effectiveEntered, syncedCount, totalCount]);

  const isComplete = progress >= 100;

  useEffect(() => {
    onProgressChange?.(progress, isComplete);
  }, [progress, isComplete, onProgressChange]);

  // Scroll-triggered GSAP animations for LEVEL 02 unlock
  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-skills-anim]', { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '[data-skills-header]',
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
        '[data-skills-inspector]',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-skills-inspector]',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-skill-cluster]',
        { opacity: 0, y: 26, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-skills-grid]',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const selectedSkill = useMemo(
    () => ALL_SKILLS.find((s) => s.id === selectedSkillId) ?? ALL_SKILLS[0],
    [selectedSkillId]
  );

  const selectedIndex = useMemo(
    () => ALL_SKILLS.findIndex((s) => s.id === selectedSkill.id),
    [selectedSkill.id]
  );

  const handleStepSkill = (direction) => {
    setHasEntered(true);
    const nextIdx = (selectedIndex + direction + ALL_SKILLS.length) % ALL_SKILLS.length;
    onSelectSkill?.(ALL_SKILLS[nextIdx].id);
  };

  const handleCardClick = (skillId) => {
    setHasEntered(true);
    onSelectSkill?.(skillId);
  };

  const handleSyncAll = () => {
    setHasEntered(true);
    onSyncAllSkills?.();
  };

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'all'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const selectedAccent = ACCENT_STYLES[selectedSkill.accent] ?? ACCENT_STYLES.purple;

  return (
    <section
      id="level-02"
      ref={sectionRef}
      aria-labelledby="level-02-heading"
      className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8 lg:px-16 xl:px-24"
    >
      {/* Light vignette veil preserving clear visibility of the 3D Skills Universe behind */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/45 via-void/25 to-void/85"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 lg:gap-8">
        {/* Level 02 Header */}
        <header
          data-skills-anim
          data-skills-header
          className="pointer-events-auto flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-neon-pink/80 bg-neon-pink/12 px-3 py-1 font-ui text-[11px] tracking-widest text-neon-pink shadow-[0_0_16px_rgba(255,42,133,0.28)]">
              <Orbit size={13} />
              <span>STAGE 02 UNLOCKED</span>
            </span>
            <span className="font-ui text-[11px] tracking-widest text-electric-green uppercase">
              3D HOLOGRAPHIC TECH CONSTELLATION
            </span>
          </div>

          <h2
            id="level-02-heading"
            className="level-title-glow text-[clamp(1.35rem,3.6vw,2.55rem)] leading-tight tracking-wider"
          >
            LEVEL 02 — SKILLS UNIVERSE
          </h2>

          <div className="flex items-center gap-2">
            <span className="h-0.5 w-16 bg-electric-green shadow-[0_0_10px_#39ff14]" />
            <span className="h-0.5 w-10 bg-neon-pink shadow-[0_0_10px_#ff2a85]" />
            <span className="h-px flex-1 bg-neon-purple/45" />
          </div>

          {/* Interactive Cluster Filter Tabs */}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange?.('all')}
              className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-ui text-[10px] tracking-wider transition-all sm:text-[11px] ${
                activeCategory === 'all'
                  ? 'border-electric-green bg-electric-green/15 text-electric-green shadow-[0_0_14px_rgba(57,255,20,0.3)]'
                  : 'border-neon-purple/45 bg-void/75 text-white/70 hover:border-neon-pink/70 hover:text-white'
              }`}
            >
              <Compass size={12} />
              <span>ALL CLUSTERS ({ALL_SKILLS.length})</span>
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const active = activeCategory === category.id;
              const accentStyle = ACCENT_STYLES[category.accent];
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange?.(category.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-ui text-[10px] tracking-wider transition-all sm:text-[11px] ${
                    active
                      ? `${accentStyle.badge} shadow-[0_0_14px_rgba(157,78,221,0.35)]`
                      : 'border-neon-purple/40 bg-void/75 text-white/70 hover:border-white/50 hover:text-white'
                  }`}
                >
                  <Icon size={12} />
                  <span>
                    {category.label} ({category.skills.length})
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Open Interactive 3D Viewport Window (pointer-events-none lets cursor hit 3D cards!) */}
        <div className="pointer-events-none relative flex h-[220px] w-full flex-col justify-between border border-neon-purple/35 bg-void/10 p-3 sm:h-[280px] lg:h-[310px]">
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-electric-green/80" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-neon-pink/80" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-neon-purple/80" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-electric-green/80" />

          <div className="flex items-center justify-between">
            <span className="arcade-panel inline-flex items-center gap-2 px-2.5 py-1 font-ui text-[10px] text-electric-green">
              <span className="h-2 w-2 bg-electric-green shadow-[0_0_8px_#39ff14]" />
              LIVE 3D HOLOGRAPHIC FIELD
            </span>
            <span className="arcade-panel hidden px-2.5 py-1 font-ui text-[10px] text-white/70 sm:inline-flex">
              HOVER &amp; CLICK FLOATING 3D CARDS
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-neon-pink">
              {hoveredSkillId
                ? `TARGET LOCKED: ${
                    ALL_SKILLS.find((s) => s.id === hoveredSkillId)?.name.toUpperCase() ?? ''
                  }`
                : `SELECTED: ${selectedSkill.name.toUpperCase()}`}
            </span>
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-white/65">
              4 CLUSTERS // 16 NODES
            </span>
          </div>
        </div>

        {/* Interactive Skill Description Inspector Console */}
        <div
          data-skills-anim
          data-skills-inspector
          className="arcade-panel pointer-events-auto relative p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex-1"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-wider ${selectedAccent.badge}`}
                  >
                    <Sparkles size={11} />
                    {selectedSkill.categoryCode} // {selectedSkill.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-ui text-[10px] text-electric-green">
                    <Check size={11} />
                    DATA LOG SYNCED
                  </span>
                </div>

                <h3
                  className={`mt-2 font-display text-sm tracking-wider sm:text-base ${selectedAccent.text}`}
                >
                  {selectedSkill.name}
                </h3>
                <p className="mt-1.5 max-w-3xl font-body text-xs leading-relaxed text-white/85 sm:text-sm">
                  {selectedSkill.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Quick Prev/Next Skill Cycle Controls */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                type="button"
                onClick={() => handleStepSkill(-1)}
                className="inline-flex cursor-pointer items-center justify-center border border-neon-purple/70 bg-void/80 p-2 text-white/80 transition-colors hover:border-electric-green hover:text-electric-green"
                aria-label="Previous skill"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="min-w-[4.5rem] text-center font-ui text-[11px] text-white/70">
                {String(selectedIndex + 1).padStart(2, '0')} / {ALL_SKILLS.length}
              </span>
              <button
                type="button"
                onClick={() => handleStepSkill(1)}
                className="inline-flex cursor-pointer items-center justify-center border border-neon-purple/70 bg-void/80 p-2 text-white/80 transition-colors hover:border-neon-pink hover:text-neon-pink"
                aria-label="Next skill"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Skill Clusters Grid + Animated SVG Connecting Lines */}
        <div data-skills-grid className="pointer-events-auto relative">
          {activeCategory === 'all' && (
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-55 lg:block"
            >
              <line
                x1="250"
                y1="125"
                x2="750"
                y2="125"
                stroke="#ff2a85"
                strokeWidth="2"
                className="constellation-line"
              />
              <line
                x1="250"
                y1="375"
                x2="750"
                y2="375"
                stroke="#9d4edd"
                strokeWidth="2"
                className="constellation-line"
              />
              <line
                x1="250"
                y1="125"
                x2="250"
                y2="375"
                stroke="#39ff14"
                strokeWidth="2"
                className="constellation-line"
              />
              <line
                x1="750"
                y1="125"
                x2="750"
                y2="375"
                stroke="#39ff14"
                strokeWidth="2"
                className="constellation-line"
              />
              <line
                x1="250"
                y1="125"
                x2="750"
                y2="375"
                stroke="#9d4edd"
                strokeWidth="1.5"
                strokeOpacity="0.65"
                className="constellation-line"
              />
              <line
                x1="750"
                y1="125"
                x2="250"
                y2="375"
                stroke="#ff2a85"
                strokeWidth="1.5"
                strokeOpacity="0.65"
                className="constellation-line"
              />
            </svg>
          )}

          <div
            className={`relative z-10 grid grid-cols-1 gap-5 ${
              visibleCategories.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
            }`}
          >
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const accentStyle = ACCENT_STYLES[category.accent];
              const clusterSynced = category.skills.filter((s) =>
                inspectedSkillIds.has(s.id)
              ).length;

              return (
                <div
                  key={category.id}
                  data-skills-anim
                  data-skill-cluster
                  className={`arcade-card arcade-card--${category.accent} flex flex-col gap-4 p-5`}
                >
                  {/* Cluster Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 ${accentStyle.dot}`} />
                      <Icon size={15} className={accentStyle.text} />
                      <h3 className="font-display text-xs tracking-wider text-white sm:text-[13px]">
                        {category.label}
                      </h3>
                    </div>
                    <span className="font-ui text-[10px] text-white/65">
                      {clusterSynced}/{category.skills.length} SYNCED
                    </span>
                  </div>

                  {/* Floating Holographic Skill Cards Inside Cluster */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.skills.map((skill) => {
                      const isSelected = selectedSkillId === skill.id;
                      const isHovered = hoveredSkillId === skill.id;
                      const isSynced = inspectedSkillIds.has(skill.id);

                      return (
                        <motion.button
                          key={skill.id}
                          type="button"
                          data-active={isSelected || isHovered ? 'true' : 'false'}
                          onMouseEnter={() => onHoverSkill?.(skill.id)}
                          onMouseLeave={() => onHoverSkill?.(null)}
                          onFocus={() => onHoverSkill?.(skill.id)}
                          onBlur={() => onHoverSkill?.(null)}
                          onClick={() => handleCardClick(skill.id)}
                          whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                          className={`holo-skill-card holo-skill-card--${category.accent} flex cursor-pointer flex-col items-start gap-1.5 px-3.5 py-3 text-left`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span
                              className={`font-ui text-xs font-bold tracking-wide ${
                                isSelected || isHovered ? accentStyle.text : 'text-white'
                              }`}
                            >
                              {skill.name}
                            </span>
                            {isSynced ? (
                              <Check size={12} className="shrink-0 text-electric-green" />
                            ) : (
                              <span className="h-1.5 w-1.5 shrink-0 bg-white/30" />
                            )}
                          </div>

                          {isSelected && (
                            <p className="font-body text-[11px] leading-snug text-white/75">
                              {skill.description}
                            </p>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reusable LEVEL 02 Completion Indicator */}
        <div className="pointer-events-auto">
          <LevelProgressBar
            levelLabel="LEVEL 02"
            unitLabel="SKILLS"
            syncedCount={syncedCount}
            totalCount={totalCount}
            progress={progress}
            isComplete={isComplete}
            onSyncAll={handleSyncAll}
            nextLevelLabel="NEXT: LEVEL 03"
            nextLevelId="level-03"
          />
        </div>
      </div>
    </section>
  );
}
