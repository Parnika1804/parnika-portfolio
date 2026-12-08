import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  Radio,
  Send,
  Sparkles,
  Terminal,
  Trophy,
} from 'lucide-react';
import { CONTACT_CONFIG, SOCIAL_LINKS } from '@constants/contact';
import { gsap } from '@utils/gsap';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { LevelProgressBar } from '@components/hud/LevelProgressBar';

const SOCIAL_ICONS = {
  github: Code2,
  linkedin: Briefcase,
  email: Mail,
};

const ACCENT_STYLES = {
  green: {
    text: 'text-electric-green',
    badge: 'border-electric-green/75 bg-electric-green/12 text-electric-green',
  },
  purple: {
    text: 'text-neon-purple',
    badge: 'border-neon-purple/75 bg-neon-purple/15 text-neon-purple',
  },
  pink: {
    text: 'text-neon-pink',
    badge: 'border-neon-pink/75 bg-neon-pink/15 text-neon-pink',
  },
};

export function ContactSection({
  hoveredSocialId = null,
  onHoverSocial,
  portalHovered = false,
  syncedChannelIds,
  onChannelSync,
  onSyncAllChannels,
  onOpenVictory,
  onProgressChange,
}) {
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [hasEntered, setHasEntered] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState(CONTACT_CONFIG.defaultSubject);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const effectiveEntered = reducedMotion || hasEntered;
  const totalChannels = SOCIAL_LINKS.length;
  const syncedCount = syncedChannelIds.size;

  const progress = useMemo(() => {
    const baseArrival = effectiveEntered ? 25 : 0;
    const channelScore = Math.round((syncedCount / totalChannels) * 75);
    return Math.min(100, baseArrival + channelScore);
  }, [effectiveEntered, syncedCount, totalChannels]);

  const isComplete = progress >= 100;

  useEffect(() => {
    onProgressChange?.(progress, isComplete);
  }, [progress, isComplete, onProgressChange]);

  // GSAP ScrollTrigger animations for Final Level
  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-contact-anim]', { opacity: 1, y: 0, x: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '[data-contact-header]',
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
        '[data-contact-terminal]',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-contact-grid]',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-contact-social]',
        { opacity: 0, y: 22, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-contact-grid]',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const dynamicMailtoHref = useMemo(() => {
    const cleanSubject = subject.trim() || CONTACT_CONFIG.defaultSubject;
    const greeting = senderName.trim() ? `Hi Parnika,\n\nI'm ${senderName.trim()}.\n\n` : 'Hi Parnika,\n\n';
    const bodyText =
      message.trim() ||
      "I explored your 3D retro developer portfolio and would love to connect about collaborating!";
    return `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(`${greeting}${bodyText}`)}`;
  }, [message, senderName, subject]);

  const handleCopyEmail = async () => {
    setHasEntered(true);
    onChannelSync?.('email');
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      }
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleTransmitEmail = () => {
    setHasEntered(true);
    onChannelSync?.('email');
  };

  const handleSocialClick = (socialId) => {
    setHasEntered(true);
    onChannelSync?.(socialId);
  };

  const handleSyncAll = () => {
    setHasEntered(true);
    onSyncAllChannels?.();
  };

  return (
    <section
      id="final-level"
      ref={sectionRef}
      aria-labelledby="final-level-heading"
      className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-center px-5 pt-24 pb-28 sm:px-8 lg:px-16 xl:px-24"
    >
      {/* Atmospheric legibility gradient keeping the 3D Contact Portal sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/45 via-void/30 to-void/95"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 lg:gap-8">
        {/* Final Level Header */}
        <header
          data-contact-anim
          data-contact-header
          className="pointer-events-auto flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-neon-pink/85 bg-neon-pink/15 px-3 py-1 font-ui text-[11px] tracking-widest text-neon-pink shadow-[0_0_16px_rgba(255,42,133,0.32)]">
              <Radio size={13} className="animate-pulse" />
              <span>FINAL STAGE UNLOCKED</span>
            </span>
            <span className="font-ui text-[11px] tracking-widest text-electric-green uppercase">
              {CONTACT_CONFIG.statusLabel}
            </span>
          </div>

          <h2
            id="final-level-heading"
            className="level-title-glow text-[clamp(1.25rem,3.4vw,2.45rem)] leading-tight tracking-wider"
          >
            FINAL LEVEL — CONTACT &amp; CONNECTIONS
          </h2>

          <div className="flex items-center gap-2">
            <span className="h-0.5 w-16 bg-neon-pink shadow-[0_0_10px_#ff2a85]" />
            <span className="h-0.5 w-12 bg-electric-green shadow-[0_0_10px_#39ff14]" />
            <span className="h-px flex-1 bg-neon-purple/50" />
          </div>
        </header>

        {/* Interactive 3D Contact Portal Viewport Window */}
        <div className="pointer-events-none relative flex h-[220px] w-full flex-col justify-between border border-neon-pink/40 bg-void/10 p-3 sm:h-[275px] lg:h-[310px]">
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-neon-pink/85" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-electric-green/85" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-neon-purple/85" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-neon-pink/85" />

          <div className="flex items-center justify-between">
            <span className="arcade-panel inline-flex items-center gap-2 px-2.5 py-1 font-ui text-[10px] text-electric-green">
              <span className="h-2 w-2 bg-electric-green shadow-[0_0_8px_#39ff14]" />
              3D TRANSMISSION PORTAL ONLINE
            </span>
            <span className="arcade-panel hidden px-2.5 py-1 font-ui text-[10px] text-white/75 sm:inline-flex">
              CLICK 3D PORTAL CORE FOR VICTORY SCREEN
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-neon-pink">
              {portalHovered
                ? 'PORTAL CHARGED — CLICK TO COMPLETE'
                : hoveredSocialId
                  ? `RELAY LOCKED: ${hoveredSocialId.toUpperCase()}`
                  : CONTACT_CONFIG.locationLabel}
            </span>
            <span className="arcade-panel px-2.5 py-1 font-ui text-[10px] text-white/70">
              {syncedCount}/{totalChannels} CHANNELS SYNCED
            </span>
          </div>
        </div>

        {/* Two-Column Pixel-Art Contact Terminal + Social Relays */}
        <div
          data-contact-grid
          className="pointer-events-auto grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          {/* Left: Pixel-Art Contact Terminal */}
          <div
            data-contact-anim
            data-contact-terminal
            className="arcade-panel flex flex-col overflow-hidden border-electric-green/65 lg:col-span-7"
          >
            {/* Pixel Terminal Window Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-void/85 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-neon-pink" />
                <span className="h-2.5 w-2.5 bg-neon-purple" />
                <span className="h-2.5 w-2.5 bg-electric-green" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-ui text-[11px] text-electric-green">
                  <Terminal size={12} />
                  PARNIKA_COMMS.EXE
                </span>
              </div>
              <span className="font-ui text-[10px] text-white/55">PORT 443 // READY</span>
            </div>

            {/* Collaboration Message + Terminal Form */}
            <div className="flex flex-col gap-4 p-5 sm:p-6">
              <div className="border-l-2 border-neon-pink bg-neon-pink/5 px-3.5 py-3">
                <p className="font-display text-[11px] leading-relaxed text-neon-pink">
                  {CONTACT_CONFIG.collaborationHeading}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-white/85">
                  {CONTACT_CONFIG.collaborationMessage}
                </p>
              </div>

              {/* Editable Terminal Fields powering the live mailto: payload */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-ui text-[10px] tracking-widest text-white/65">
                    $ SENDER_NAME
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="Player 02 / Your Name"
                    className="border border-neon-purple/55 bg-void/90 px-3 py-2 font-body text-xs text-white placeholder:text-white/35 focus:border-electric-green focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-ui text-[10px] tracking-widest text-white/65">
                    $ SUBJECT_LINE
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Collaboration / Internship"
                    className="border border-neon-purple/55 bg-void/90 px-3 py-2 font-body text-xs text-white placeholder:text-white/35 focus:border-electric-green focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-ui text-[10px] tracking-widest text-white/65">
                  $ MESSAGE_PAYLOAD
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Type your message, project idea, or role details..."
                  className="resize-none border border-neon-purple/55 bg-void/90 px-3 py-2 font-body text-xs leading-relaxed text-white placeholder:text-white/35 focus:border-electric-green focus:outline-none"
                />
              </label>

              {/* Working Email Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.a
                  href={dynamicMailtoHref}
                  onClick={handleTransmitEmail}
                  whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="arcade-start-btn inline-flex items-center gap-2.5 px-5 py-3 text-[11px] tracking-wider uppercase"
                >
                  <Send size={14} />
                  <span>TRANSMIT EMAIL</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 border-2 border-electric-green/75 bg-electric-green/10 px-4 py-2.5 font-ui text-[11px] text-electric-green transition-all hover:bg-electric-green hover:text-void hover:shadow-[0_0_16px_rgba(57,255,20,0.45)]"
                >
                  {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
                </button>
              </div>

              {/* Clearly marked placeholder notice when contact.js still has placeholder values */}
              {CONTACT_CONFIG.emailIsPlaceholder && (
                <p className="border border-neon-purple/35 bg-void/80 px-3 py-2 font-ui text-[10px] text-white/60">
                  PLACEHOLDER MODE: Update <code className="text-electric-green">src/constants/contact.js</code> with
                  your real email, GitHub, and LinkedIn URLs.
                </p>
              )}
            </div>
          </div>

          {/* Right: Social Connection Cards (GitHub, LinkedIn, Email) */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] ?? Mail;
              const accentStyle = ACCENT_STYLES[social.accent] ?? ACCENT_STYLES.purple;
              const isSynced = syncedChannelIds.has(social.id);
              const isHovered = hoveredSocialId === social.id;
              const isExternal = social.id !== 'email';

              return (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  data-contact-anim
                  data-contact-social
                  data-synced={isSynced || isHovered ? 'true' : 'false'}
                  onMouseEnter={() => onHoverSocial?.(social.id)}
                  onMouseLeave={() => onHoverSocial?.(null)}
                  onFocus={() => onHoverSocial?.(social.id)}
                  onBlur={() => onHoverSocial?.(null)}
                  onClick={() => handleSocialClick(social.id)}
                  whileHover={reducedMotion ? undefined : { y: -4, x: 3 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  className={`arcade-card arcade-card--${social.accent} group flex flex-col gap-2.5 p-5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-ui text-[10px] tracking-widest ${accentStyle.badge}`}
                    >
                      <Icon size={12} />
                      <span>
                        {social.code} // {social.label}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 font-ui text-[10px] text-white/65">
                      {social.isPlaceholder && (
                        <span className="mr-1 border border-white/20 px-1.5 py-0.5 text-[9px] text-white/55">
                          PLACEHOLDER
                        </span>
                      )}
                      {isSynced ? (
                        <span className="inline-flex items-center gap-1 text-electric-green">
                          <Check size={12} />
                          LINKED
                        </span>
                      ) : (
                        <ExternalLink
                          size={13}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </span>
                  </div>

                  <p className={`break-all font-ui text-xs font-bold ${accentStyle.text}`}>
                    {social.handle}
                  </p>
                  <p className="font-body text-xs leading-relaxed text-white/75">
                    {social.description}
                  </p>
                </motion.a>
              );
            })}

            {/* Direct Victory Screen Launch Card */}
            <motion.button
              type="button"
              data-contact-anim
              data-contact-social
              onClick={onOpenVictory}
              whileHover={reducedMotion ? undefined : { y: -3, scale: 1.01 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              className="arcade-panel flex w-full cursor-pointer items-center justify-between gap-3 border-electric-green/75 px-5 py-4 text-left transition-all hover:border-electric-green hover:shadow-[0_0_24px_rgba(57,255,20,0.35)]"
            >
              <div className="flex items-center gap-3">
                <Trophy size={18} className="text-electric-green" />
                <div>
                  <p className="font-display text-[11px] tracking-wider text-electric-green">
                    FINAL LEVEL COMPLETE
                  </p>
                  <p className="mt-0.5 font-ui text-[10px] text-white/70">
                    OPEN VICTORY SCOREBOARD &amp; REPLAY
                  </p>
                </div>
              </div>
              <Sparkles size={15} className="text-neon-pink" />
            </motion.button>
          </div>
        </div>

        {/* Reusable Final Level Completion Progress Bar */}
        <div className="pointer-events-auto">
          <LevelProgressBar
            levelLabel="FINAL LEVEL"
            unitLabel="CHANNELS"
            syncedCount={syncedCount}
            totalCount={totalChannels}
            progress={progress}
            isComplete={isComplete}
            onSyncAll={handleSyncAll}
            nextLevelLabel="ALL STAGES UNLOCKED ★"
          />
        </div>

        {/* Minimal Arcade Footer */}
        <footer className="pointer-events-auto flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-center font-ui text-[10px] text-white/75 sm:flex-row sm:text-left">
          <span>PARNIKA NAGPAL // RETRO 3D DEVELOPER PORTFOLIO</span>
          <span>REACT • THREE.JS • R3F • GSAP • FRAMER MOTION</span>
        </footer>
      </div>
    </section>
  );
}
