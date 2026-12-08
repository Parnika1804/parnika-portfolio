import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  GraduationCap,
  Lock,
  Sparkles,
  Trophy,
  Unlock,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE_TIMELINE,
  TIMELINE_FILTERS,
} from '@constants/experience';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { LevelProgressBar } from '@components/hud/LevelProgressBar';

const BADGE_ICONS = {
  'codex-sahara': Trophy,
  'ti-wise': Briefcase,
  'gcloud-moneyverse': Cloud,
};

const TIMELINE_ICONS = {
  education: GraduationCap,
  internship: Briefcase,
  hackathon: Trophy,
};

const ACCENT_STYLES = {
  pink: {
    text: 'text-neon-pink',
    badge: 'border-neon-pink/75 bg-neon-pink/15 text-neon-pink',
    dot: 'bg-neon-pink shadow-[0_0_10px_#ff2a85]',
  },
  green: {
    text: 'text-electric-green',
    badge: 'border-electric-green/75 bg-electric-green/12 text-electric-green',
    dot: 'bg-electric-green shadow-[0_0_10px_#39ff14]',
  },
  purple: {
    text: 'text-neon-purple',
    badge: 'border-neon-purple/75 bg-neon-purple/15 text-neon-purple',
    dot: 'bg-neon-purple shadow-[0_0_10px_#9d4edd]',
  },
};

export function ExperienceSection({
  hoveredAchievementId = null,
  onHoverAchievement,
  unlockedAchievementIds,
  onUnlockAchievement,
  onUnlockAllAchievements,
  recentUnlockToast = null,
  onProgressChange,
}) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [hasEntered, setHasEntered] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeNodeId, setActiveNodeId] = useState('edu-chitkara');
  const [inspectedNodeIds, setInspectedNodeIds] = useState(() => new Set(['edu-chitkara']));

  const effectiveEntered = reducedMotion || hasEntered;
  const totalTrackable = ACHIEVEMENTS.length + EXPERIENCE_TIMELINE.length;
  const syncedTrackable = unlockedAchievementIds.size + inspectedNodeIds.size;

  const progress = useMemo(() => {
    const baseArrival = effectiveEntered ? 20 : 0;
    const itemScore = Math.round((syncedTrackable / totalTrackable) * 80);
    return Math.min(100, baseArrival + itemScore);
  }, [effectiveEntered, syncedTrackable, totalTrackable]);

  const isComplete = progress >= 100;

  useEffect(() => {
    onProgressChange?.(progress, isComplete);
  }, [progress, isComplete, onProgressChange]);

  // GSAP ScrollTrigger animations for LEVEL 04
  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-exp-anim]', { opacity: 1, y: 0, x: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '[data-exp-header]',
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
        '[data-exp-badge]',
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-exp-badges-grid]',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-exp-node]',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-exp-timeline]',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const visibleTimeline = useMemo(
    () =>
      activeFilter === 'all'
        ? EXPERIENCE_TIMELINE
        : EXPERIENCE_TIMELINE.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const handleBadgeClick = (achievementId) => {
    setHasEntered(true);
    onUnlockAchievement?.(achievementId);
  };

  const handleSelectNode = (node) => {
    setHasEntered(true);
    setActiveNodeId(node.id);
    setInspectedNodeIds((prev) => {
      if (prev.has(node.id)) return prev;
      const next = new Set(prev);
      next.add(node.id);
      return next;
    });
    if (node.linkedAchievementId) {
      onUnlockAchievement?.(node.linkedAchievementId);
    }
  };

  const handleSyncAll = () => {
    setHasEntered(true);
    onUnlockAllAchievements?.();
    setInspectedNodeIds(new Set(EXPERIENCE_TIMELINE.map((n) => n.id)));
  };

  return (
    <section
      id="level-04"
      ref={sectionRef}
      aria-labelledby="level-04-heading"
      className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8 lg:px-16 xl:px-24"
    >
      {/* Subtle vertical backdrop gradient for crisp legibility over the 3D Trophy Vault */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/45 via-void/30 to-void/90"
      />

      {/* Retro Game "ACHIEVEMENT UNLOCKED" Toast */}
      <AnimatePresence>
        {recentUnlockToast && (
          <motion.div
            key={recentUnlockToast.id}
            initial={reducedMotion ? false : { opacity: 0, y: -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed top-20 right-4 z-40 sm:right-6"
            role="status"
            aria-live="polite"
          >
            <div className="arcade-panel flex items-center gap-3 border-electric-green/90 px-4 py-3 shadow-[0_0_26px_rgba(57,255,20,0.4)]">
              <div className="flex h-8 w-8 items-center justify-center border border-electric-green bg-electric-green/15 text-electric-green">
                <Trophy size={16} />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-wider text-electric-green">
                  ACHIEVEMENT UNLOCKED ★
                </p>
                <p className="mt-0.5 font-ui text-[11px] text-white">
                  {recentUnlockToast.title}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 lg:gap-8">
        {/* Level 04 Header */}
        <header
          data-exp-anim
          data-exp-header
          className="pointer-events-auto flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-neon-purple/85 bg-neon-purple/15 px-3 py-1 font-ui text-[11px] tracking-widest text-neon-purple shadow-[0_0_16px_rgba(157,78,221,0.3)]">
              <Award size={13} />
              <span>STAGE 04 UNLOCKED</span>
            </span>
            <span className="font-ui text-[11px] tracking-widest text-electric-green uppercase">
              TROPHY VAULT // QUEST TIMELINE
            </span>
          </div>

          <h2
            id="level-04-heading"
            className="level-title-glow text-[clamp(1.25rem,3.4vw,2.4rem)] leading-tight tracking-wider"
          >
            LEVEL 04 — EXPERIENCE &amp; ACHIEVEMENTS
          </h2>

          <div className="flex items-center gap-2">
            <span className="h-0.5 w-16 bg-neon-purple shadow-[0_0_10px_#9d4edd]" />
            <span className="h-0.5 w-10 bg-electric-green shadow-[0_0_10px_#39ff14]" />
            <span className="h-px flex-1 bg-neon-pink/45" />
          </div>
        </header>

        {/* Open Interactive 3D Trophy Vault Viewport Window */}
        <div className="pointer-events-none relative flex h-[210px] w-full flex-col justify-between border border-neon-purple/40 bg-void/10 p-3 sm:h-[260px] lg:h-[290px]">
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-neon-purple/85" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-electric-green/85" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-neon-pink/85" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-neon-purple/85" />

          <div className="flex items-center justify-between">
            <span className="arcade-panel inline-flex items-center gap-2 px-2.5 py-1 font-ui text-[10px] text-neon-purple">
              <span className="h-2 w-2 bg-electric-green shadow-[0_0_8px_#39ff14]" />
              LIVE 3D TROPHY VAULT
            </span>
            <span className="arcade-panel hidden px-2.5 py-1 font-ui text-[10px] text-white/75 sm:inline-flex">
              CLICK 3D TROPHIES OR BADGES TO UNLOCK
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-electric-green">
              {hoveredAchievementId
                ? `INSPECTING: ${
                    ACHIEVEMENTS.find((a) => a.id === hoveredAchievementId)?.title.toUpperCase() ??
                    ''
                  }`
                : `BADGES UNLOCKED: ${unlockedAchievementIds.size}/${ACHIEVEMENTS.length}`}
            </span>
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-neon-pink">
              CHITKARA UNIV • 3RD YEAR
            </span>
          </div>
        </div>

        {/* Education Crest Plaque */}
        <div
          data-exp-anim
          data-exp-header
          className="arcade-card arcade-card--purple pointer-events-auto flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-neon-purple bg-neon-purple/15 text-neon-purple shadow-[0_0_14px_rgba(157,78,221,0.35)]">
              <GraduationCap size={20} />
            </div>
            <div>
              <span className="font-ui text-[10px] tracking-widest text-electric-green uppercase">
                ACADEMIC BASE // EDUCATION
              </span>
              <h3 className="mt-1 font-display text-xs leading-relaxed text-white sm:text-sm">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 font-body text-xs text-white/80 sm:text-sm">
                {EDUCATION.institution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <span className="border border-neon-pink/70 bg-neon-pink/15 px-3 py-1 font-ui text-[11px] text-neon-pink">
              {EDUCATION.year.toUpperCase()}
            </span>
            {EDUCATION.period && (
              <span className="border border-white/20 bg-void/80 px-3 py-1 font-ui text-[11px] text-white/75">
                {EDUCATION.period}
              </span>
            )}
          </div>
        </div>

        {/* 3 Unlockable Achievement Badge Cards */}
        <div
          data-exp-badges-grid
          className="pointer-events-auto grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {ACHIEVEMENTS.map((achievement) => {
            const Icon = BADGE_ICONS[achievement.id] ?? Award;
            const accentStyle = ACCENT_STYLES[achievement.accent] ?? ACCENT_STYLES.purple;
            const isUnlocked = unlockedAchievementIds.has(achievement.id);
            const isHovered = hoveredAchievementId === achievement.id;

            return (
              <motion.button
                key={achievement.id}
                type="button"
                data-exp-anim
                data-exp-badge
                data-synced={isUnlocked || isHovered ? 'true' : 'false'}
                onMouseEnter={() => onHoverAchievement?.(achievement.id)}
                onMouseLeave={() => onHoverAchievement?.(null)}
                onFocus={() => onHoverAchievement?.(achievement.id)}
                onBlur={() => onHoverAchievement?.(null)}
                onClick={() => handleBadgeClick(achievement.id)}
                whileHover={reducedMotion ? undefined : { y: -5, scale: 1.015 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className={`arcade-card arcade-card--${achievement.accent} group flex w-full cursor-pointer flex-col justify-between gap-4 p-5 text-left`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-widest ${accentStyle.badge}`}
                    >
                      <Icon size={12} />
                      {achievement.badgeCode}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 font-ui text-[10px] ${
                        isUnlocked ? 'text-electric-green' : 'text-white/50'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <Unlock size={12} />
                          UNLOCKED
                        </>
                      ) : (
                        <>
                          <Lock size={12} />
                          LOCKED
                        </>
                      )}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xs leading-relaxed tracking-wide sm:text-[13px] ${
                      isUnlocked ? accentStyle.text : 'text-white/90'
                    }`}
                  >
                    {achievement.title}
                  </h3>
                  <p className="mt-1 font-ui text-[11px] text-white/65">{achievement.subtitle}</p>
                  <p className="mt-2.5 font-body text-xs leading-relaxed text-white/80">
                    {achievement.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-ui text-[10px]">
                  <span className="text-white/60">{achievement.rankLabel}</span>
                  <span className={isUnlocked ? 'text-electric-green' : accentStyle.text}>
                    {isUnlocked ? 'BADGE CLAIMED ★' : 'CLICK TO UNLOCK'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Experience, Hackathon & Academic Timeline */}
        <div
          data-exp-timeline
          className="arcade-panel pointer-events-auto flex flex-col gap-5 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles size={15} className="text-neon-pink" />
              <h3 className="font-display text-xs tracking-wider text-white sm:text-sm">
                EXPERIENCE &amp; HACKATHON TIMELINE
              </h3>
            </div>

            {/* Timeline Category Filters */}
            <div className="flex flex-wrap gap-1.5">
              {TIMELINE_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`cursor-pointer border px-2.5 py-1 font-ui text-[10px] tracking-wider transition-all ${
                      active
                        ? 'border-electric-green bg-electric-green/15 text-electric-green'
                        : 'border-neon-purple/45 bg-void/80 text-white/65 hover:border-neon-pink/70 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Glowing Arcade Spine */}
          <div className="relative flex flex-col gap-4 pl-6 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-0.5 bg-gradient-to-b from-neon-purple via-electric-green to-neon-pink sm:left-2.5"
            />

            {visibleTimeline.map((node) => {
              const Icon = TIMELINE_ICONS[node.category] ?? Sparkles;
              const accentStyle = ACCENT_STYLES[node.accent] ?? ACCENT_STYLES.purple;
              const isExpanded = activeNodeId === node.id;
              const isInspected = inspectedNodeIds.has(node.id);

              return (
                <div key={node.id} data-exp-anim data-exp-node className="relative">
                  {/* Timeline Checkpoint Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 -left-[22px] h-3.5 w-3.5 border-2 border-void sm:-left-[28px] ${
                      isExpanded || isInspected ? accentStyle.dot : 'bg-elevated'
                    }`}
                  />

                  <motion.button
                    type="button"
                    data-synced={isExpanded ? 'true' : 'false'}
                    onClick={() => handleSelectNode(node)}
                    onMouseEnter={() => {
                      if (node.linkedAchievementId) {
                        onHoverAchievement?.(node.linkedAchievementId);
                      }
                    }}
                    onMouseLeave={() => {
                      if (node.linkedAchievementId) {
                        onHoverAchievement?.(null);
                      }
                    }}
                    whileHover={reducedMotion ? undefined : { x: 4 }}
                    className={`arcade-card arcade-card--${node.accent} flex w-full cursor-pointer flex-col p-4 text-left sm:p-5`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-widest ${accentStyle.badge}`}
                          >
                            <Icon size={11} />
                            {node.typeLabel}
                          </span>
                          <span className="font-ui text-[10px] text-white/60">
                            {node.stageTag}
                          </span>
                          {node.date && (
                            <span className="font-ui text-[10px] text-white/50">
                              • {node.date}
                            </span>
                          )}
                        </div>

                        <h4
                          className={`mt-2 font-display text-xs leading-relaxed sm:text-[13px] ${accentStyle.text}`}
                        >
                          {node.title}
                        </h4>
                        <p className="mt-0.5 font-ui text-[11px] text-white/75">
                          {node.organization}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 font-ui text-[10px]">
                        {isInspected && (
                          <span className="inline-flex items-center gap-1 text-electric-green">
                            <Check size={12} />
                            LOGGED
                          </span>
                        )}
                        <ChevronDown
                          size={15}
                          className={`text-white/60 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-electric-green' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="node-details"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3.5 space-y-2.5 border-t border-white/10 pt-3">
                            <p className="font-body text-xs leading-relaxed text-white/85">
                              {node.summary}
                            </p>
                            <ul className="space-y-1.5">
                              {node.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 font-body text-[11px] text-white/75"
                                >
                                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${accentStyle.dot}`} />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reusable LEVEL 04 Completion Indicator */}
        <div className="pointer-events-auto">
          <LevelProgressBar
            levelLabel="LEVEL 04"
            unitLabel="MILESTONES"
            syncedCount={syncedTrackable}
            totalCount={totalTrackable}
            progress={progress}
            isComplete={isComplete}
            onSyncAll={handleSyncAll}
            nextLevelLabel="NEXT: FINAL LEVEL"
            nextLevelId="final-level"
          />
        </div>
      </div>
    </section>
  );
}
