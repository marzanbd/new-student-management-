import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  BookOpen,
  Settings,
  Target
} from 'lucide-react';
import { useRoutine } from '../context/useRoutine';

export default function Navigation({ currentTab, setTab }) {
  const { todayFocusMinutes, profile, tasks, weeklyRoutine } = useRoutine();

  const pendingCount = tasks.filter((t) => t.status !== 'completed').length;
  const dayMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayMap[new Date().getDay()] || 'sat';
  const todaySlots = (weeklyRoutine[todayKey] || []).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'routine', label: 'Schedule', icon: Calendar, count: todaySlots },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, count: pendingCount },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'profile', label: 'Settings', icon: Settings }
  ];

  const focusPercent = Math.min(100, Math.round((todayFocusMinutes / 300) * 100));

  return (
    <>
      {/* Desktop Sidebar (Full Height, Fixed & Sticky Pinned Bottom) */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 border-r border-[var(--surface-border)] p-4 h-screen sticky top-0 bg-[var(--bg-base)] justify-between z-30 select-none">
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2 py-3 mb-5 border-b border-[var(--surface-border)] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-sm shadow-xs">
                PR
              </div>
              <div className="min-w-0">
                <div className="font-heading font-bold text-sm leading-tight text-[var(--text-main)] flex items-center gap-1.5">
                  <span>PolyRoutine</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] text-[var(--text-subtle)] font-medium truncate">
                  {profile?.department?.split(' ')[0] || 'Polytechnic'} • {profile?.semester?.replace(' Semester', '') || '4th'}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links with Framer Motion Sliding Pill */}
          <nav className="space-y-1 relative">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-left cursor-pointer z-10 ${
                    isActive
                      ? 'text-[var(--accent-primary-text)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebarActivePill"
                      className="absolute inset-0 bg-[var(--accent-primary)] rounded-xl shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={isActive ? 'text-[var(--accent-primary-text)]' : 'text-[var(--text-muted)]'} />
                    <span>{item.label}</span>
                  </div>

                  {Boolean(item.count) && (
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[var(--accent-primary-text)]/20 text-[var(--accent-primary-text)]'
                          : 'bg-[var(--surface-card)] text-[var(--text-subtle)] border border-[var(--surface-border)]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Strictly Sticky / Pinned to Bottom Target Card */}
        <div className="sticky bottom-0 bg-[var(--bg-base)] pt-3 pb-1 border-t border-[var(--surface-border)]">
          <div className="p-3 rounded-xl border border-[var(--surface-border-strong)] bg-[var(--surface-card)] space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-main)]">
              <span className="flex items-center gap-1.5">
                <Target size={14} className="text-emerald-500 shrink-0" />
                <span>Study Focus Target</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {Math.round((todayFocusMinutes / 300) * 100)}%
              </span>
            </div>

            <div className="w-full bg-[var(--surface-border)] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((todayFocusMinutes / 300) * 100))}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] font-mono">
              <span>{todayFocusMinutes}m recorded</span>
              <span>Goal: 5h/day</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-base)]/95 backdrop-blur-md border-t border-[var(--surface-border)] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center py-1.5 px-3 rounded-lg text-[10px] font-medium transition-all ${
                isActive
                  ? 'text-[var(--text-main)] font-semibold'
                  : 'text-[var(--text-subtle)] hover:text-[var(--text-muted)]'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[var(--text-main)] mb-0.5' : 'text-[var(--text-subtle)] mb-0.5'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
