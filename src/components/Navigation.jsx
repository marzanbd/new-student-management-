import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  BookOpen,
  Settings,
  Target,
  Home
} from 'lucide-react';
import { useRoutine } from '../context/useRoutine';

export default function Navigation({ currentTab, setTab }) {
  const { todayFocusMinutes, profile, switchViewMode } = useRoutine();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'routine', label: 'Schedule', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'profile', label: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Desktop Sidebar (Full Height, Fixed & Sticky Pinned Bottom) */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 border-r border-[var(--surface-border)] p-4 h-screen sticky top-0 bg-[var(--bg-base)] justify-between z-30">
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2 py-3 mb-5 border-b border-[var(--surface-border)] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-sm tracking-tighter">
                PR
              </div>
              <div className="min-w-0">
                <div className="font-heading font-bold text-sm leading-tight text-[var(--text-main)]">
                  PolyRoutine
                </div>
                <div className="text-[10px] text-[var(--text-subtle)] font-medium truncate">
                  {profile?.department?.split(' ')[0] || 'Polytechnic'} • {profile?.semester?.replace(' Semester', '') || 'OS'}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)]'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Jump to Landing Page */}
          <div className="pt-3 mt-3 border-t border-[var(--surface-border)]">
            <button
              onClick={() => switchViewMode('landing')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)] transition-colors text-left cursor-pointer"
            >
              <Home size={16} />
              <span>Landing Page</span>
            </button>
          </div>
        </div>

        {/* Strictly Sticky / Pinned to Bottom Target Card */}
        <div className="sticky bottom-0 bg-[var(--bg-base)] pt-3 pb-1 border-t border-[var(--surface-border)]">
          <div className="p-3 rounded-xl border border-[var(--surface-border-strong)] bg-[var(--surface-card)] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-main)]">
              <span className="flex items-center gap-1.5">
                <Target size={14} className="text-white" />
                <span>Study Focus Target</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {Math.round((todayFocusMinutes / 300) * 100)}%
              </span>
            </div>

            <div className="w-full bg-[var(--surface-border)] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-300"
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
        <button
          onClick={() => switchViewMode('landing')}
          className="flex flex-col items-center py-1.5 px-3 rounded-lg text-[10px] font-medium text-[var(--text-subtle)] hover:text-[var(--text-muted)] transition-all"
        >
          <Home size={18} className="text-[var(--text-subtle)] mb-0.5" />
          <span>Home</span>
        </button>
      </div>
    </>
  );
}
