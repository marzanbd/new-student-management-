import { useState, useEffect } from 'react';
import { useRoutine } from '../context/useRoutine';
import { Sun, Moon, Clock, Settings, BookOpen } from 'lucide-react';

export default function Header({ onOpenSettings }) {
  const { theme, setTheme, profile, weeklyRoutine, DAYS_OF_WEEK } = useRoutine();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time (e.g. 02:45:10 PM)
  const timeStr = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  // Format date (e.g. Friday, Sep 11)
  const dateStr = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  // Today key
  const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[currentTime.getDay()] || 'sat';
  const todayInfo = DAYS_OF_WEEK.find((d) => d.id === todayKey);

  // Active routine slot right now
  const nowMins = currentTime.getHours() * 60 + currentTime.getMinutes();
  const todaySlots = weeklyRoutine[todayKey] || [];

  const activeSlot = todaySlots.find((slot) => {
    if (!slot?.start || !slot?.end || typeof slot.start !== 'string' || !slot.start.includes(':')) {
      return false;
    }
    const [sh, sm] = slot.start.split(':').map(Number);
    const [eh, em] = slot.end.split(':').map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) return false;
    const startMins = sh * 60 + sm;
    const endMins = eh * 60 + em;
    if (startMins <= endMins) {
      return nowMins >= startMins && nowMins < endMins;
    } else {
      return nowMins >= startMins || nowMins < endMins;
    }
  });

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-[var(--surface-border)]">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="badge-minimal">
            <BookOpen size={12} /> {profile.department || 'CST'} • {profile.semester || '4th Semester'}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/10">
            {todayInfo?.name}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">
          {profile.name || 'Student Workstation'}
        </h1>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          {dateStr} • Target GPA: {profile.targetGpa || '3.80'}
        </p>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        {/* Monospaced Live Clock */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-mono font-medium text-[var(--text-main)]">
          <Clock size={13} className="text-[var(--text-muted)]" />
          <span>{timeStr}</span>
        </div>

        {/* Currently Active Period Badge */}
        {activeSlot && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="truncate max-w-[160px]">Now: {activeSlot.title}</span>
          </div>
        )}

        {/* Dark / Light Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Settings & Profile Trigger */}
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-[var(--surface-border-strong)] text-[var(--text-main)] text-xs font-medium transition-all cursor-pointer"
          title="Open Settings & Backup"
        >
          <Settings size={14} className="text-[var(--text-muted)]" />
          <span className="hidden sm:inline">Settings</span>
        </button>
      </div>
    </header>
  );
}
