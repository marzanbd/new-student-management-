import { useState, useEffect, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Sun,
  Moon,
  Clock,
  Settings,
  BookOpen,
  LogOut,
  Home,
  ChevronDown
} from 'lucide-react';

export default function Header({ onOpenSettings }) {
  const {
    theme,
    setTheme,
    profile,
    currentUser,
    logout,
    switchViewMode,
    weeklyRoutine,
    DAYS_OF_WEEK
  } = useRoutine();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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

  const displayName = currentUser?.name || profile.name || 'Polytechnic Student';
  const displayEmail = currentUser?.email || profile.email || 'student@gmail.com';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-[var(--surface-border)] relative">
      <div>
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className="badge-minimal">
            <BookOpen size={12} /> {profile.department || 'CST'} • {profile.semester || '4th Sem'}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/10">
            {todayInfo?.name}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">
          {displayName}
        </h1>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          {dateStr} • Target GPA: {profile.targetGpa || '3.85'}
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

        {/* Landing Page Button */}
        <button
          onClick={() => switchViewMode('landing')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer shadow-xs"
          title="Return to Landing Page"
        >
          <Home size={14} />
          <span className="hidden sm:inline">Landing Page</span>
        </button>

        {/* Dark / Light Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Account / Profile Dropdown Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer"
          >
            <div className="w-6 h-6 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-xs flex items-center justify-center shadow-xs">
              {initial}
            </div>
            <span className="text-xs font-semibold text-[var(--text-main)] hidden md:inline truncate max-w-[100px]">
              {displayName.split(' ')[0]}
            </span>
            <ChevronDown size={13} className="text-[var(--text-muted)]" />
          </button>

          {/* Dropdown Popup */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-[var(--surface-border-strong)] bg-[var(--surface-card)] shadow-2xl p-3 z-50 space-y-2 animate-in fade-in-50 duration-150">
              <div className="border-b border-[var(--surface-border)] pb-2 px-1">
                <div className="font-semibold text-xs text-[var(--text-main)] truncate">
                  {displayName}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate font-mono">
                  {displayEmail}
                </div>
                <div className="text-[10px] text-[var(--text-subtle)] mt-1">
                  {profile.department}
                </div>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenSettings?.();
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors text-left cursor-pointer"
                >
                  <Settings size={14} />
                  <span>Account & Settings</span>
                </button>

                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    switchViewMode('landing');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors text-left cursor-pointer"
                >
                  <Home size={14} />
                  <span>View Landing Page</span>
                </button>

                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition-colors text-left cursor-pointer pt-1 border-t border-[var(--surface-border)]"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
