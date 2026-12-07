import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Sparkles, Trophy } from 'lucide-react';

const TOTAL_SEGMENTS = 12;

export function LevelProgressBar({
  levelLabel = 'LEVEL 01',
  syncedCount = 0,
  totalCount = 4,
  progress = 0,
  isComplete = false,
  onSyncAll,
  nextLevelLabel = 'LEVEL 02 // LOCKED',
}) {
  const filledSegments = Math.round((progress / 100) * TOTAL_SEGMENTS);

  return (
    <div
      data-about-anim
      className={`arcade-panel relative overflow-hidden p-4 transition-all duration-300 sm:p-5 ${
        isComplete
          ? 'border-electric-green/90 shadow-[0_0_28px_rgba(57,255,20,0.3)]'
          : 'border-neon-purple/75'
      }`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Status & Title */}
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center border-2 ${
              isComplete
                ? 'border-electric-green bg-electric-green/15 text-electric-green shadow-[0_0_14px_rgba(57,255,20,0.45)]'
                : 'border-neon-pink/80 bg-neon-pink/15 text-neon-pink'
            }`}
          >
            {isComplete ? <Trophy size={18} /> : <Sparkles size={18} />}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-xs tracking-wider text-white sm:text-sm">
                {levelLabel} {isComplete ? 'COMPLETE' : 'PROGRESS'}
              </span>
              {isComplete && (
                <motion.span
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1 border border-electric-green bg-electric-green/15 px-2 py-0.5 font-ui text-[10px] text-electric-green"
                >
                  <CheckCircle2 size={11} />
                  CLEARED
                </motion.span>
              )}
            </div>
            <p className="mt-1 font-ui text-[11px] text-white/70">
              {syncedCount}/{totalCount} PROFILE LOGS SYNCED •{' '}
              <span className={isComplete ? 'text-electric-green' : 'text-neon-pink'}>
                {progress}% XP
              </span>
            </p>
          </div>
        </div>

        {/* Center: Segmented Pixel Progress Bar */}
        <div className="flex flex-1 flex-col gap-1.5 lg:max-w-md">
          <div
            className="grid grid-cols-12 gap-1 border-2 border-neon-purple/70 bg-void/90 p-1.5"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${levelLabel} completion progress`}
          >
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
              const active = idx < filledSegments;
              return (
                <span
                  key={idx}
                  className={`h-3 transition-all duration-200 ${
                    active
                      ? isComplete
                        ? 'bg-electric-green shadow-[0_0_8px_#39ff14]'
                        : idx % 3 === 0
                          ? 'bg-neon-pink shadow-[0_0_8px_#ff2a85]'
                          : 'bg-neon-purple shadow-[0_0_8px_#9d4edd]'
                      : 'bg-elevated'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Sync All / Next Level Locked Teaser */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!isComplete && onSyncAll && (
            <button
              type="button"
              onClick={onSyncAll}
              className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-electric-green/80 bg-electric-green/10 px-3 py-2 font-ui text-[11px] text-electric-green transition-all hover:bg-electric-green hover:text-void hover:shadow-[0_0_18px_rgba(57,255,20,0.55)]"
            >
              <CheckCircle2 size={13} />
              <span>SYNC ALL LOGS</span>
            </button>
          )}

          <div className="inline-flex items-center gap-1.5 border border-white/15 bg-void/80 px-3 py-2 font-ui text-[10px] text-white/55">
            <Lock size={12} className="text-neon-purple" />
            <span>{nextLevelLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
