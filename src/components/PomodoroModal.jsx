import { useState, useEffect, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import { X, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

export default function PomodoroModal({ isOpen, onClose, selectedTask }) {
  const { addFocusMinutes } = useRoutine();

  const [mode, setMode] = useState('focus'); // focus (25m), short (5m), long (15m)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const initialTime = mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60;
  const timerRef = useRef(null);

  // Switch mode
  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    const mins = newMode === 'focus' ? 25 : newMode === 'short' ? 5 : 15;
    setTimeLeft(mins * 60);
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            if (mode === 'focus') {
              addFocusMinutes(25);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, mode, addFocusMinutes]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressPercent = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="clean-card w-full max-w-sm p-6 space-y-6 shadow-2xl relative bg-[var(--surface-card)] border-white/20">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Title */}
        <div className="text-center space-y-1">
          <div className="badge-minimal mx-auto">
            <Sparkles size={11} />
            <span>Deep Focus Engine</span>
          </div>
          <h3 className="text-base font-bold text-[var(--text-main)]">
            {selectedTask ? selectedTask.title : 'Study Focus Session'}
          </h3>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center justify-center gap-1.5 p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
          {[
            { id: 'focus', label: 'Focus (25m)' },
            { id: 'short', label: 'Short Break (5m)' },
            { id: 'long', label: 'Long Break (15m)' }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => handleSwitchMode(m.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                mode === m.id
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Circular Countdown Progress */}
        <div className="flex flex-col items-center justify-center my-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Circle */}
              <circle
                cx="50"
                cy="50"
                r="44"
                className="text-slate-200 dark:text-white/10 stroke-current"
                strokeWidth="5"
                fill="transparent"
              />
              {/* Progress Circle */}
              <circle
                cx="50"
                cy="50"
                r="44"
                className="text-slate-900 dark:text-white stroke-current transition-all duration-300"
                strokeWidth="5"
                strokeDasharray={2 * Math.PI * 44}
                strokeDashoffset={2 * Math.PI * 44 * (1 - progressPercent / 100)}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold font-mono tracking-tight text-[var(--text-main)]">
                {timeFormatted}
              </span>
              <span className="text-[11px] text-[var(--text-muted)] mt-1 uppercase tracking-widest font-medium">
                {isRunning ? 'Running' : 'Paused'}
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="btn-primary px-6 py-2.5"
          >
            {isRunning ? (
              <>
                <Pause size={15} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={15} fill="currentColor" />
                <span>Start</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              setTimeLeft(initialTime);
            }}
            className="btn-secondary p-2.5 rounded-xl"
            title="Reset timer"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
