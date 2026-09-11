import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, X, Timer, Sparkles, Coffee } from 'lucide-react';
import { useRoutine } from '../context/useRoutine';

export default function PomodoroModal({ isOpen, onClose, selectedTask = null }) {
  const { tasks, logPomodoroTime } = useRoutine();

  const [mode, setMode] = useState('focus'); // 'focus' (25m), 'break' (5m), 'longBreak' (15m)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [linkedTaskId, setLinkedTaskId] = useState(selectedTask?.id || '');

  const intervalRef = useRef(null);

  // Set default time when mode changes
  const setModeTimer = useCallback((newMode) => {
    setIsRunning(false);
    setMode(newMode);
    if (newMode === 'focus') setTimeLeft(25 * 60);
    else if (newMode === 'break') setTimeLeft(5 * 60);
    else if (newMode === 'longBreak') setTimeLeft(15 * 60);
  }, []);

  // Play audio beep on complete via Web Audio API
  const playChime = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      }
    } catch (e) {
      console.warn('Audio chime fallback:', e);
    }
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            playChime();

            if (mode === 'focus') {
              setSessionsCompleted(s => s + 1);
              logPomodoroTime(linkedTaskId || null, 25);
              setMode('break');
              return 5 * 60;
            } else {
              setMode('focus');
              return 25 * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode, linkedTaskId, logPomodoroTime, playChime]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const totalModeDuration = mode === 'focus' ? 25 * 60 : (mode === 'break' ? 5 * 60 : 15 * 60);
  const progressPercent = ((totalModeDuration - timeLeft) / totalModeDuration) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="relative w-full max-w-md p-6 md:p-8 rounded-3xl glass-panel bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-2">
            <Timer size={14} /> Focus Engine
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">
            Pomodoro Focus
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Study uninterrupted, maximize retention & track your CST hours
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 mb-6 border border-slate-200/60 dark:border-white/5">
          <button
            onClick={() => setModeTimer('focus')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'focus'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles size={14} /> Focus (25m)
          </button>
          <button
            onClick={() => setModeTimer('break')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'break'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Coffee size={14} /> Break (5m)
          </button>
          <button
            onClick={() => setModeTimer('longBreak')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mode === 'longBreak'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Long (15m)
          </button>
        </div>

        {/* Circular Progress & Digital Display */}
        <div className="relative flex flex-col items-center justify-center my-6">
          <div className="w-56 h-56 rounded-full border-8 border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center relative shadow-inner">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="112"
                cy="112"
                r="104"
                className={`transition-all duration-1000 ${
                  mode === 'focus' ? 'text-indigo-500' : 'text-emerald-500'
                }`}
                strokeWidth="8"
                strokeDasharray={2 * Math.PI * 104}
                strokeDashoffset={2 * Math.PI * 104 * (1 - progressPercent / 100)}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>
            <span className="text-5xl font-mono font-extrabold tracking-tight text-slate-900 dark:text-white">
              {formattedTime}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">
              {mode === 'focus' ? '🔥 Focus Time' : '☕ Relax & Recharge'}
            </span>
          </div>
        </div>

        {/* Linked Task Selector */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
            Link session to task (optional):
          </label>
          <select
            value={linkedTaskId}
            onChange={(e) => setLinkedTaskId(e.target.value)}
            className="w-full text-xs font-semibold py-2.5"
          >
            <option value="">-- General Study Session --</option>
            {tasks
              .filter(t => t.status !== 'Completed')
              .map(t => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.subjectName})
                </option>
              ))}
          </select>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-all cursor-pointer ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/30 hover:scale-105'
            }`}
          >
            {isRunning ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
          </button>

          <button
            onClick={() => setModeTimer(mode)}
            className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            title="Reset Timer"
          >
            <RotateCcw size={20} />
          </button>
        </div>

        {/* Session Stats */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 flex justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
          <span>Completed Sessions: <strong className="text-indigo-500">{sessionsCompleted}</strong></span>
          <span>Logged Time: <strong className="text-emerald-500">{sessionsCompleted * 25} min</strong></span>
        </div>
      </div>
    </div>
  );
}
