import { useState, useEffect, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import { X, Play, Pause, RotateCcw, Sparkles, Maximize2, Minimize2, Waves } from 'lucide-react';

class FocusAudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.gainNode = null;
    this.sourceNode = null;
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }
  playChime() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.4);
      g.gain.setValueAtTime(0.3, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 1.2);
    } catch {}
  }
  stop() {
    if (this.sourceNode) {
      try { this.sourceNode.stop(); } catch {}
      this.sourceNode = null;
    }
  }
  play(type) {
    this.stop();
    if (type === 'none') return;
    try {
      this.init();
      if (!this.ctx) return;
      this.gainNode.gain.setValueAtTime(0.25, this.ctx.currentTime);
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      if (type === 'alpha') {
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        osc1.frequency.value = 200;
        osc2.frequency.value = 240;
        osc1.connect(this.gainNode);
        osc2.connect(this.gainNode);
        osc1.start();
        osc2.start();
        this.sourceNode = { stop: () => { try { osc1.stop(); osc2.stop(); } catch {} } };
        return;
      }

      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (type === 'rain') {
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 3.5;
        } else {
          data[i] = white * 0.3;
        }
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = type === 'rain' ? 'lowpass' : 'bandpass';
      filter.frequency.value = type === 'rain' ? 800 : 1000;
      noise.connect(filter);
      filter.connect(this.gainNode);
      noise.start();
      this.sourceNode = noise;
    } catch {}
  }
}

const synthInstance = new FocusAudioSynthesizer();

export default function PomodoroModal({ isOpen, onClose, selectedTask }) {
  const { addFocusMinutes } = useRoutine();

  const [mode, setMode] = useState('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundscape, setSoundscape] = useState('none');
  const [isZenMode, setIsZenMode] = useState(false);

  const initialTime = mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60;
  const timerRef = useRef(null);

  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    const mins = newMode === 'focus' ? 25 : newMode === 'short' ? 5 : 15;
    setTimeLeft(mins * 60);
  };

  useEffect(() => {
    if (isRunning && soundscape !== 'none') {
      synthInstance.play(soundscape);
    } else {
      synthInstance.stop();
    }
    return () => synthInstance.stop();
  }, [isRunning, soundscape]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            synthInstance.playChime();
            if (mode === 'focus') addFocusMinutes(25);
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

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsRunning((r) => !r);
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        setIsRunning(false);
        setTimeLeft(initialTime);
      } else if (e.code === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, initialTime, onClose]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressPercent = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <div className={`fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 ${isZenMode ? 'p-0' : ''}`}>
      <div className={`clean-card w-full shadow-2xl relative bg-[var(--surface-card)] transition-all ${
        isZenMode ? 'h-full max-w-none rounded-none flex flex-col items-center justify-center border-none' : 'max-w-md p-6 space-y-4'
      }`}>
        <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10">
          <button onClick={() => setIsZenMode(!isZenMode)} className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-white/10 cursor-pointer" title="Zen Mode">
            {isZenMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-white/10 cursor-pointer" title="Close">
            <X size={16} />
          </button>
        </div>

        <div className="text-center space-y-1">
          <div className="badge-minimal mx-auto">
            <Sparkles size={11} />
            <span>Deep Focus Studio</span>
          </div>
          <h3 className="text-base font-bold text-[var(--text-main)] truncate max-w-xs mx-auto">
            {selectedTask ? selectedTask.title : 'Study Focus Session'}
          </h3>
        </div>

        <div className="flex items-center justify-center gap-1.5 p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] max-w-xs mx-auto">
          {[
            { id: 'focus', label: 'Focus (25m)' },
            { id: 'short', label: 'Break (5m)' },
            { id: 'long', label: 'Long (15m)' }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => handleSwitchMode(m.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                mode === m.id ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center my-2">
          <div className={`relative flex items-center justify-center ${isZenMode ? 'w-64 h-64' : 'w-44 h-44'}`}>
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" className="text-slate-200 dark:text-white/10 stroke-current" strokeWidth="4.5" fill="transparent" />
              <circle
                cx="50" cy="50" r="44"
                className="text-emerald-500 stroke-current transition-all duration-300"
                strokeWidth="4.5" strokeDasharray={2 * Math.PI * 44}
                strokeDashoffset={2 * Math.PI * 44 * (1 - progressPercent / 100)}
                strokeLinecap="round" fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`font-bold font-mono tracking-tight text-[var(--text-main)] ${isZenMode ? 'text-5xl' : 'text-3xl'}`}>
                {timeFormatted}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] mt-1 uppercase tracking-widest font-semibold">
                {isRunning ? 'Focused' : 'Paused'}
              </span>
            </div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] space-y-1.5 max-w-xs mx-auto w-full">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1 font-semibold">
              <Waves size={12} className="text-emerald-500" />
              <span>Ambient Soundscape</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[
              { id: 'none', label: 'Off' },
              { id: 'rain', label: '🌧️ Rain' },
              { id: 'alpha', label: '🧠 Alpha' }
            ].map((snd) => (
              <button
                key={snd.id}
                onClick={() => setSoundscape(snd.id)}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                  soundscape === snd.id ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-2xs' : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)]'
                }`}
              >
                {snd.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 pt-1">
          <button onClick={() => setIsRunning(!isRunning)} className="btn-primary px-7 py-2.5 shadow-md">
            {isRunning ? (<><Pause size={15} /><span>Pause</span></>) : (<><Play size={15} fill="currentColor" /><span>Start</span></>)}
          </button>
          <button onClick={() => { setIsRunning(false); setTimeLeft(initialTime); }} className="btn-secondary p-2.5 rounded-xl" title="Reset (R)">
            <RotateCcw size={15} />
          </button>
        </div>

        <div className="text-[10px] text-[var(--text-subtle)] text-center font-mono">
          [Space] Play/Pause • [R] Reset • [Esc] Exit
        </div>
      </div>
    </div>
  );
}
