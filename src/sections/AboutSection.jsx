import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Binary,
  Brain,
  Check,
  ChevronRight,
  Cpu,
  GraduationCap,
  Layers,
  Rocket,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { LevelProgressBar } from '@components/hud/LevelProgressBar';

const PROFILE_CARDS = [
  {
    id: 'ai-ml',
    code: 'LOG 01',
    title: 'Artificial Intelligence & ML',
    accent: 'green',
    icon: Brain,
    accentText: 'text-electric-green',
    badgeClass: 'border-electric-green/60 bg-electric-green/10 text-electric-green',
    summary:
      'Exploring machine learning pipelines, neural models, and intelligent automation tailored for adaptive software.',
    briefing:
      'Focused on building practical AI/ML workflows—from data exploration and model evaluation to deploying smart features inside real applications.',
    tags: ['Machine Learning', 'Deep Learning', 'Intelligent Systems'],
  },
  {
    id: 'fullstack',
    code: 'LOG 02',
    title: 'Full-Stack Development',
    accent: 'pink',
    icon: Layers,
    accentText: 'text-neon-pink',
    badgeClass: 'border-neon-pink/60 bg-neon-pink/10 text-neon-pink',
    summary:
      'Crafting responsive user interfaces paired with structured, scalable backend services and clean architectures.',
    briefing:
      'Enjoys owning the entire product stack—connecting interactive frontend design systems with reliable APIs, databases, and smooth performance.',
    tags: ['Interactive UI', 'Backend APIs', 'End-to-End Web'],
  },
  {
    id: 'dsa',
    code: 'LOG 03',
    title: 'Data Structures & Algorithms',
    accent: 'purple',
    icon: Binary,
    accentText: 'text-neon-purple',
    badgeClass: 'border-neon-purple/70 bg-neon-purple/15 text-neon-purple',
    summary:
      'Strengthening core computer science foundations through structured algorithmic thinking and problem solving.',
    briefing:
      'Approaches complex engineering problems with clean logic, optimal time-space tradeoffs, and disciplined debugging habits.',
    tags: ['Problem Solving', 'CS Fundamentals', 'Optimization'],
  },
  {
    id: 'real-world',
    code: 'LOG 04',
    title: 'Real-World Tech Solutions',
    accent: 'green',
    icon: Rocket,
    accentText: 'text-electric-green',
    badgeClass: 'border-electric-green/60 bg-electric-green/10 text-electric-green',
    summary:
      'Translating engineering ideas into practical software products designed to solve tangible everyday challenges.',
    briefing:
      'Driven by impact—bridging AI/ML intelligence with thoughtful engineering to ship reliable tools people genuinely enjoy using.',
    tags: ['Product Mindset', 'Practical Impact', 'Applied Engineering'],
  },
];

const DOSSIER_FIELDS = [
  {
    icon: Terminal,
    label: 'PLAYER NAME',
    value: 'Parnika Nagpal',
    highlight: 'text-neon-pink',
  },
  {
    icon: GraduationCap,
    label: 'EDUCATION',
    value: '3rd Year B.E. Computer Science Engineering',
    highlight: 'text-white',
  },
  {
    icon: Cpu,
    label: 'SPECIALIZATION',
    value: 'Artificial Intelligence & Machine Learning',
    highlight: 'text-electric-green',
  },
];

export function AboutSection({ onLevelCompleteChange }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [hasEntered, setHasEntered] = useState(false);
  const [activeCardId, setActiveCardId] = useState('ai-ml');
  const [syncedIds, setSyncedIds] = useState(() => new Set(['ai-ml']));

  const syncedCount = syncedIds.size;
  const totalCount = PROFILE_CARDS.length;

  const effectiveEntered = reducedMotion || hasEntered;

  const progress = useMemo(() => {
    const baseArrival = effectiveEntered ? 20 : 0;
    const cardScore = Math.round((syncedCount / totalCount) * 80);
    return Math.min(100, baseArrival + cardScore);
  }, [effectiveEntered, syncedCount, totalCount]);

  const isComplete = progress >= 100;

  useEffect(() => {
    onLevelCompleteChange?.(isComplete);
  }, [isComplete, onLevelCompleteChange]);

  // GSAP ScrollTrigger choreography for unlocking LEVEL 01
  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-about-anim]', { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '[data-about-header]',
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
        '[data-about-dossier]',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-about-dossier]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-about-card]',
        { opacity: 0, y: 26, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-about-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectCard = (cardId) => {
    setHasEntered(true);
    setActiveCardId((prev) => (prev === cardId ? cardId : cardId));
    setSyncedIds((prev) => {
      if (prev.has(cardId)) return prev;
      const next = new Set(prev);
      next.add(cardId);
      return next;
    });
  };

  const handleSyncAll = () => {
    setHasEntered(true);
    setSyncedIds(new Set(PROFILE_CARDS.map((card) => card.id)));
  };

  return (
    <section
      id="level-01"
      ref={sectionRef}
      aria-labelledby="level-01-heading"
      className="pointer-events-none relative flex min-h-[100dvh] w-full items-center px-5 py-24 sm:px-8 lg:px-16 xl:px-24"
    >
      {/* Subtle dark legibility veil so the 3D avatar & artifacts shine behind crisp UI */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/25 via-void/55 to-void/85"
      />

      <div className="pointer-events-auto relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 lg:gap-10">
        {/* Level Unlock Header Banner */}
        <header data-about-anim data-about-header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-electric-green/80 bg-electric-green/10 px-3 py-1 font-ui text-[11px] tracking-widest text-electric-green shadow-[0_0_16px_rgba(57,255,20,0.28)]">
              <ShieldCheck size={13} />
              <span>STAGE UNLOCKED</span>
            </span>
            <span className="font-ui text-[11px] tracking-widest text-neon-pink uppercase">
              CHARACTER DOSSIER // P1 BIO
            </span>
          </div>

          <h2
            id="level-01-heading"
            className="level-title-glow text-[clamp(1.4rem,3.6vw,2.6rem)] leading-tight tracking-wider"
          >
            LEVEL 01 — ABOUT ME
          </h2>

          <div className="flex items-center gap-2">
            <span className="h-0.5 w-16 bg-neon-pink shadow-[0_0_10px_#ff2a85]" />
            <span className="h-0.5 w-8 bg-electric-green shadow-[0_0_10px_#39ff14]" />
            <span className="h-px flex-1 bg-neon-purple/40" />
          </div>
        </header>

        {/* Main Two-Column RPG Dossier + Interactive Focus Cards */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Character Dossier Card */}
          <motion.article
            data-about-anim
            data-about-dossier
            whileHover={reducedMotion ? undefined : { y: -3 }}
            className="arcade-card arcade-card--purple flex flex-col gap-5 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-neon-purple/40 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-electric-green shadow-[0_0_8px_#39ff14]" />
                <span className="font-display text-[11px] tracking-wider text-white">
                  PLAYER PROFILE
                </span>
              </div>
              <span className="border border-neon-pink/60 bg-neon-pink/15 px-2 py-0.5 font-ui text-[10px] text-neon-pink">
                CLASS: CSE • AI/ML
              </span>
            </div>

            {/* Structured Education & Identity Specs */}
            <dl className="flex flex-col gap-3">
              {DOSSIER_FIELDS.map(({ icon: Icon, label, value, highlight }) => (
                <div
                  key={label}
                  className="border border-neon-purple/35 bg-void/75 px-3.5 py-2.5 transition-colors hover:border-neon-pink/65"
                >
                  <dt className="flex items-center gap-2 font-ui text-[10px] tracking-widest text-white/55">
                    <Icon size={12} className="text-neon-purple" />
                    <span>{label}</span>
                  </dt>
                  <dd className={`mt-1 font-body text-sm font-bold sm:text-[15px] ${highlight}`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Developer Bio Introduction */}
            <div className="space-y-3 border-t border-neon-purple/35 pt-4 text-xs leading-relaxed text-white/85 sm:text-sm">
              <p>
                Hi, I&apos;m <strong className="text-neon-pink">Parnika Nagpal</strong> — a 3rd Year
                B.E. Computer Science Engineering student specializing in{' '}
                <strong className="text-electric-green">
                  Artificial Intelligence &amp; Machine Learning
                </strong>
                .
              </p>
              <p className="text-white/75">
                I love combining strong computer science fundamentals with modern engineering to
                build intelligent, end-to-end software—spanning AI &amp; ML systems, full-stack web
                applications, algorithmic problem solving, and real-world technology solutions.
              </p>
            </div>

            {/* Quest Prompt Hint */}
            <div className="flex items-center justify-between border border-electric-green/35 bg-electric-green/5 px-3 py-2 font-ui text-[10px] text-electric-green">
              <span>QUEST: INSPECT ALL 4 PROFILE LOGS</span>
              <span className="arcade-blink">_</span>
            </div>
          </motion.article>

          {/* Right Column: 4 Interactive Profile Information Cards */}
          <div
            data-about-grid
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {PROFILE_CARDS.map((card) => {
              const Icon = card.icon;
              const isSynced = syncedIds.has(card.id);
              const isExpanded = activeCardId === card.id;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  data-about-anim
                  data-about-card
                  data-synced={isSynced ? 'true' : 'false'}
                  onClick={() => handleSelectCard(card.id)}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  aria-expanded={isExpanded}
                  className={`arcade-card arcade-card--${card.accent} group flex w-full cursor-pointer flex-col justify-between p-5 text-left`}
                >
                  <div>
                    {/* Card Top Meta Row */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-wider ${card.badgeClass}`}
                      >
                        <Icon size={12} />
                        {card.code}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 font-ui text-[10px] ${
                          isSynced ? 'text-electric-green' : 'text-white/45'
                        }`}
                      >
                        {isSynced ? (
                          <>
                            <Check size={12} />
                            SYNCED
                          </>
                        ) : (
                          <>
                            <span>INSPECT</span>
                            <ChevronRight
                              size={12}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </>
                        )}
                      </span>
                    </div>

                    {/* Card Title & Core Description */}
                    <h3
                      className={`font-display text-xs leading-relaxed tracking-wide sm:text-[13px] ${card.accentText}`}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-white/80">
                      {card.summary}
                    </p>
                  </div>

                  {/* Interactive Expandable Mission Briefing */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="briefing"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3.5 border-t border-white/10 pt-3">
                          <p className="font-body text-[11px] leading-relaxed text-white/70">
                            {card.briefing}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {card.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-neon-purple/50 bg-void/85 px-2 py-0.5 font-ui text-[10px] text-white/85"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Gaming-Style LEVEL 01 Completion Indicator */}
        <LevelProgressBar
          levelLabel="LEVEL 01"
          unitLabel="PROFILE LOGS"
          syncedCount={syncedCount}
          totalCount={totalCount}
          progress={progress}
          isComplete={isComplete}
          onSyncAll={handleSyncAll}
          nextLevelLabel="NEXT: LEVEL 02"
          nextLevelId="level-02"
        />
      </div>
    </section>
  );
}
