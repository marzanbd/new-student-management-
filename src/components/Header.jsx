import { useState, useEffect, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Sun,
  Moon,
  Clock,
  Settings,
  BookOpen,
  LogOut,
  ChevronDown
} from 'lucide-react';

export default function Header({ onOpenSettings }) {
  const {
    theme,
    setTheme,
    profile,
    currentUser,
    logout,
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

  const displayName = currentUser?.name || profile?.name || 'Polytechnic Student';
  const displayEmail = currentUser?.email || profile?.email || 'student@gmail.com';
  const initial = (displayName ? String(displayName).charAt(0) : 'P').toUpperCase();

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--surface-border)] relative">
      {/* Left Context: Academic Track & Live Day */}
      <div className="flex items-center gap-2 flex-wrap min-w-0">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-semibold text-[var(--text-main)] shadow-2xs">
          <BookOpen size={13} className="text-emerald-500 shrink-0" />
          <span className="truncate max-w-[260px] sm:max-w-xs">
            {profile.department || 'CST'} • {profile.semester || '4th Semester'}
          </span>
        </div>

        <span className="text-xs font-bold px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
          {todayInfo?.name}
        </span>

        <span className="text-xs font-medium text-[var(--text-muted)] hidden sm:inline shrink-0">
          {dateStr}
        </span>
      </div>

      {/* Right Controls: Active Slot, Live Clock, Theme Toggle, User Profile */}
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-end">
        {/* Currently Active Period Badge (High contrast in Light & Dark modes) */}
        {activeSlot && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-[180px]">Now: {activeSlot.title}</span>
          </div>
        )}

        {/* Monospaced Live Clock */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-mono font-semibold text-[var(--text-main)] shadow-2xs shrink-0">
          <Clock size={13} className="text-emerald-500 shrink-0" />
          <span>{timeStr}</span>
        </div>

        {/* Dark / Light Toggle */}
        <button
          type="button"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer shadow-2xs shrink-0"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-slate-700" />}
        </button>

        {/* Account / Profile Dropdown Menu */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 p-1 pr-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-[var(--surface-border-strong)] hover:bg-[var(--surface-card-hover)] transition-all cursor-pointer shadow-2xs"
            title="User Profile Menu"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-500 text-black font-extrabold text-xs flex items-center justify-center shadow-xs">
              {initial}
            </div>
            <span className="text-xs font-bold text-[var(--text-main)] hidden md:inline truncate max-w-[110px]">
              {displayName.split(' ')[0]}
            </span>
            <ChevronDown size={13} className="text-[var(--text-muted)] shrink-0" />
          </button>

          {/* Dropdown Popup */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-[var(--surface-border-strong)] bg-[var(--surface-card)] shadow-2xl p-3 z-50 space-y-2 animate-in fade-in-50 duration-150">
              <div className="border-b border-[var(--surface-border)] pb-2 px-1">
                <div className="font-bold text-xs text-[var(--text-main)] truncate">
                  {displayName}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate font-mono">
                  {displayEmail}
                </div>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium mt-1 truncate">
                  {profile.polytechnic}
                </div>
                <div className="text-[10px] text-[var(--text-subtle)] truncate">
                  {profile.department}
                </div>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenSettings?.();
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors text-left cursor-pointer"
                >
                  <Settings size={14} className="shrink-0" />
                  <span>Account & Settings</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 transition-colors text-left cursor-pointer pt-1 border-t border-[var(--surface-border)]"
                >
                  <LogOut size={14} className="shrink-0" />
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
