import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { X, Play, Pause, RotateCcw } from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';
import type { RoutineSlot, StudyTask } from '../types/routine';

interface PomodoroModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTask: StudyTask | RoutineSlot | null;
}

type TimerMode = 'focus' | 'short' | 'long';

const POMODORO_MODES: { id: TimerMode; label: string; minutes: number }[] = [
  { id: 'focus', label: 'Focus 25m', minutes: 25 },
  { id: 'short', label: 'Short 5m', minutes: 5 },
  { id: 'long', label: 'Long 15m', minutes: 15 }
];

export default function PomodoroModal({ isOpen, onClose, selectedTask }: PomodoroModalProps) {
  const { addFocusMinutes } = useRoutine();

  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const initialTime = mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60;
  const timerRef = useRef<number | null>(null);

  const handleSwitchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsRunning(false);
    const preset = POMODORO_MODES.find((m) => m.id === newMode);
    setTimeLeft((preset?.minutes || 25) * 60);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current !== null) window.clearInterval(timerRef.current);
            setIsRunning(false);
            if (mode === 'focus') {
              addFocusMinutes(25);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [isRunning, mode, addFocusMinutes]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressRatio = Math.min(1, Math.max(0, (initialTime - timeLeft) / initialTime));
  const circumference = 2 * Math.PI * 44;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-4 bg-scrim"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pomodoro-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.28, ease: DUSK_EASE }}
            className="dusk-glass w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-7 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-glass-rule">
              <div className="min-w-0">
                <h2 id="pomodoro-modal-title" className="text-xl font-display font-medium text-glass-ink">
                  {selectedTask ? selectedTask.title : 'Study focus session'}
                </h2>
                <p className="text-xs text-glass-muted mt-1">
                  {isRunning ? 'Focus timer running' : 'Ready to focus'}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-glass-rule bg-transparent text-glass-ink hover:bg-glass-ink/10 cursor-pointer shrink-0"
                aria-label="Close focus timer"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Mode Pills */}
            <div
              className="grid grid-cols-3 p-1 rounded-full border border-glass-rule bg-shade/40"
              role="tablist"
              aria-label="Timer intervals"
            >
              {POMODORO_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={mode === m.id}
                  onClick={() => handleSwitchMode(m.id)}
                  className={`py-2 rounded-full text-xs font-medium border-0 cursor-pointer transition-colors whitespace-nowrap ${
                    mode === m.id
                      ? 'bg-glass-accent text-glass-accent-ink'
                      : 'bg-transparent text-glass-muted hover:text-glass-ink'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Circular Timer Display */}
            <div className="flex flex-col items-center justify-center py-2">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    stroke="var(--color-glass-rule)"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    stroke="var(--color-glass-apricot)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - progressRatio)}
                    fill="transparent"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="num font-display text-3xl font-medium text-glass-ink leading-none">
                    {timeFormatted}
                  </span>
                  <span className="text-xs text-glass-apricot mt-2">
                    {isRunning ? 'Running' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsRunning(!isRunning)}
                className="dusk-btn dusk-btn--primary"
              >
                {isRunning ? (
                  <>
                    <Pause size={16} aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play size={16} aria-hidden="true" />
                    <span>Start focus</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setTimeLeft(initialTime);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full border border-glass-rule bg-transparent text-glass-ink hover:bg-glass-ink/10 text-sm font-medium cursor-pointer transition-colors"
                title="Reset timer"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
