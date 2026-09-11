import { useState, useEffect } from 'react';
import { useRoutine } from '../context/useRoutine';
import { Sun, Moon, Sparkles, Clock, LogIn } from 'lucide-react';

export default function Header({ onOpenAuth }) {
  const { theme, setTheme, user, weeklyRoutine, DAYS_OF_WEEK } = useRoutine();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time (e.g., 08:35:12 AM)
  const timeStr = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  // Format date
  const dateStr = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  // Current day in Bengali
  const currentDayIndex = currentTime.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[currentDayIndex];
  const todayInfo = DAYS_OF_WEEK.find(d => d.id === todayKey);

  // Active routine slot right now
  const nowMins = currentTime.getHours() * 60 + currentTime.getMinutes();
  const todaySlots = weeklyRoutine[todayKey] || [];
  
  const activeSlot = todaySlots.find(slot => {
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
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4 px-2 mb-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 flex items-center gap-1.5 bg-indigo-500/10 dark:bg-indigo-500/20 px-2.5 py-1 rounded-full border border-indigo-500/20">
            <Sparkles size={13} className="animate-spin-slow" /> CST 4th Semester Study Hub
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            {todayInfo?.fullBangla}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          {user ? `Hello, ${user.displayName || 'Student'}! 👋` : 'Welcome to RoutineApp 👋'}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {dateStr} • Keep your focus sharp and conquer your exams!
        </p>
      </div>

      <div className="flex items-center gap-3 self-start md:self-auto flex-wrap">
        {/* Live Clock Badge */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-panel text-slate-800 dark:text-slate-200 text-sm font-semibold shadow-sm">
          <Clock size={16} className="text-indigo-500 animate-pulse" />
          <span className="font-mono">{timeStr}</span>
        </div>

        {/* Current Active Slot Alert */}
        {activeSlot && (
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold pulse-active">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span>NOW: {activeSlot.title}</span>
          </div>
        )}

        {/* Dark / Light Mode Switch */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2.5 rounded-2xl glass-panel text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all cursor-pointer"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* User Account / Login Button */}
        {user ? (
          <button
            onClick={() => onOpenAuth?.('profile')}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl glass-panel hover:border-indigo-500/40 transition-all cursor-pointer"
            title="View Profile"
          >
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="Avatar"
                className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-500/30"
              />
            ) : (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                {(user.displayName || user.email || 'S')[0].toUpperCase()}
              </div>
            )}
            <span className="text-xs font-bold max-w-[100px] truncate text-slate-800 dark:text-slate-200">
              {user.displayName?.split(' ')[0] || 'Profile'}
            </span>
          </button>
        ) : (
          <button
            onClick={() => onOpenAuth?.('login')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <LogIn size={15} />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
}
