import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Sparkles, X } from 'lucide-react';
import { useRoutine } from '../context/useRoutine';
import { calculateLevelProgress } from '../utils/progression';
import { DUSK_EASE } from '../utils/motion';

const SPARK_OFFSETS = [
  { x: -64, y: -42, delay: 0.05, isApricot: true },
  { x: 68, y: -36, delay: 0.12, isApricot: false },
  { x: -50, y: 38, delay: 0.18, isApricot: false },
  { x: 56, y: 32, delay: 0.22, isApricot: true },
  { x: 0, y: -62, delay: 0.08, isApricot: true }
];

export default function LevelUpModal() {
  const { levelUpEvent, dismissLevelUp, profile, currentUser } = useRoutine();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!levelUpEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissLevelUp();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [levelUpEvent, dismissLevelUp]);

  const firstName = (currentUser?.name || profile.name || 'Student').split(' ')[0];
  const progress = levelUpEvent ? calculateLevelProgress(levelUpEvent.xp) : null;

  return (
    <AnimatePresence>
      {levelUpEvent && progress && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismissLevelUp();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="level-up-title"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.34, ease: DUSK_EASE }}
            className="dusk-glass w-full max-w-md max-h-[92dvh] overflow-y-auto p-6 sm:p-7 space-y-6 text-center"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glass-apricot">
                <Sparkles size={14} aria-hidden="true" />
                <span>New rank reached</span>
              </span>
              <button
                type="button"
                onClick={dismissLevelUp}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-glass-rule bg-transparent text-glass-ink hover:bg-glass-ink/10 cursor-pointer shrink-0"
                aria-label="Close level up dialog"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Celebratory Rank Crest */}
            <div className="relative flex flex-col items-center justify-center py-2">
              {!prefersReduced &&
                SPARK_OFFSETS.map((spark, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: spark.x,
                      y: spark.y,
                      scale: [0.4, 1.15, 0.7]
                    }}
                    transition={{
                      duration: 1.1,
                      delay: spark.delay,
                      ease: DUSK_EASE
                    }}
                    className={`absolute w-2 h-2 rounded-full pointer-events-none ${
                      spark.isApricot ? 'bg-glass-apricot' : 'bg-glass-accent'
                    }`}
                  />
                ))}

              <motion.div
                initial={prefersReduced ? false : { scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.42, ease: DUSK_EASE }}
                className="w-20 h-20 rounded-full border border-glass-apricot/40 bg-glass-apricot-bg text-glass-apricot inline-flex items-center justify-center"
              >
                <Award size={34} aria-hidden="true" />
              </motion.div>

              <div className="mt-4 space-y-1.5">
                <p className="text-xs font-medium text-glass-accent">
                  Congratulations, {firstName}!
                </p>
                <h2
                  id="level-up-title"
                  className="font-display text-3xl font-medium text-glass-ink num"
                >
                  Level {levelUpEvent.newLevel}
                </h2>
                <div className="text-md font-medium text-glass-apricot">
                  {levelUpEvent.newTitle}
                </div>
              </div>
            </div>

            <p className="text-xs text-glass-muted leading-relaxed">
              You moved up from Level {levelUpEvent.previousLevel} to Level {levelUpEvent.newLevel} by{' '}
              {levelUpEvent.reason.toLowerCase()}. Every finished task and focus block builds your rank.
            </p>

            {/* Ruled Score & Next Milestone Summary */}
            <div className="border-t border-b border-glass-rule py-4 space-y-3 text-left">
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="text-glass-muted">Current score</span>
                <span className="font-semibold text-glass-ink num">{progress.xp} XP</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-glass-rule overflow-hidden" aria-hidden="true">
                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: Math.max(0.06, progress.progressRatio) }}
                  transition={{ duration: 0.55, ease: DUSK_EASE }}
                  className="h-full rounded-full bg-glass-apricot origin-left"
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="text-glass-muted">Next rank</span>
                <span className="text-glass-ink num">
                  {progress.nextLevelTitle} ({progress.nextLevelMinXp} XP)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissLevelUp}
              className="dusk-btn dusk-btn--primary w-full"
            >
              Keep going
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
