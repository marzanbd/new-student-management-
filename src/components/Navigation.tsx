import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  BookOpen,
  Settings,
  Home,
  Sun,
  Moon,
  Clock,
  LogOut,
  ChevronDown,
  type LucideIcon
} from 'lucide-react';
import { useRoutine } from '../context/useRoutine';
import { getDepartmentById } from '../data/departments';
import { DUSK_EASE } from '../utils/motion';
import type { AppTab } from '../types/routine';

interface NavigationProps {
  currentTab: AppTab;
  setTab: (tab: AppTab) => void;
  onOpenSettings?: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: LucideIcon }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'routine', label: 'Schedule', icon: Calendar },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'profile', label: 'Settings', icon: Settings }
];

export default function Navigation({ currentTab, setTab, onOpenSettings }: NavigationProps) {
  const { theme, setTheme, profile, currentUser, logout, switchViewMode } = useRoutine();

  const [currentTime, setCurrentTime] = useState<Date>(() => new Date());
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const timeStr = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const dept = getDepartmentById(profile.departmentId);
  const displayName = currentUser?.name || profile.name || 'Polytechnic Student';
  const displayEmail = currentUser?.email || '';
  const initial = displayName.charAt(0).toUpperCase();

  const handleSignOut = async () => {
    setIsDropdownOpen(false);
    await logout();
  };

  return (
    <>
      {/* Top Workspace Chrome */}
      <header className="dusk-sticky-nav">
        <div className="container flex items-center justify-between gap-2 sm:gap-3 py-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setTab('dashboard')}
            className="inline-flex items-center gap-2 sm:gap-2.5 bg-transparent border-0 p-0 cursor-pointer text-ink shrink-0"
            aria-label="PolyRoutine dashboard"
          >
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-accent-ink font-semibold text-xs shrink-0"
              aria-hidden="true"
            >
              PR
            </span>
            <span className="font-display font-medium text-md tracking-tight whitespace-nowrap hidden sm:inline md:hidden xl:inline">
              PolyRoutine
            </span>
          </button>

          {/* Animated Pill Navigation (Tablet md+ and Desktop lg+) */}
          <nav
            aria-label="Workstation sections"
            className="hidden md:flex items-center p-1 rounded-full border border-rule bg-paper-2 min-w-0"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3.5 py-2 rounded-full text-xs font-medium bg-transparent border-0 cursor-pointer transition-colors whitespace-nowrap ${isActive ? 'text-accent-ink' : 'text-muted hover:text-ink'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="appNavPill"
                      transition={{ duration: 0.24, ease: DUSK_EASE }}
                      className="absolute inset-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={14} className="relative z-10 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="hidden xl:inline-flex items-center gap-2 px-3 min-h-[38px] rounded-full border border-rule bg-paper-2 text-xs font-medium text-ink num"
              aria-label="Current local time"
            >
              <Clock size={14} className="text-muted" aria-hidden="true" />
              <span>{timeStr}</span>
            </div>

            <button
              type="button"
              onClick={() => switchViewMode('landing')}
              className="inline-flex 2xl:hidden items-center justify-center w-10 h-10 rounded-full border border-rule bg-paper-2 text-ink hover:bg-paper-3 transition-colors cursor-pointer"
              title="Open public landing page"
              aria-label="Open public landing page"
            >
              <Home size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => switchViewMode('landing')}
              className="hidden 2xl:inline-flex dusk-btn dusk-btn--app"
              title="Open public landing page"
            >
              <Home size={14} aria-hidden="true" />
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-rule bg-paper-2 text-ink hover:bg-paper-3 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to bone light theme' : 'Switch to dusk dark theme'}
              aria-label={theme === 'dark' ? 'Switch to bone light theme' : 'Switch to dusk dark theme'}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            {/* Account Popover */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-expanded={isDropdownOpen}
                aria-haspopup="menu"
                className="dusk-btn dusk-btn--app"
              >
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt=""
                    className="w-5 h-5 rounded-full object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-ink text-xs font-semibold shrink-0"
                    aria-hidden="true"
                  >
                    {initial}
                  </span>
                )}
                <span className="hidden xl:inline truncate max-w-[84px]">
                  {displayName.split(' ')[0]}
                </span>
                <ChevronDown size={14} className="text-muted shrink-0" aria-hidden="true" />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: DUSK_EASE }}
                    className="absolute right-0 top-full mt-2 w-64 dusk-panel p-3 z-[var(--z-dropdown)] space-y-2"
                  >
                    <div className="border-b border-rule pb-2.5 px-1 space-y-0.5">
                      <div className="font-medium text-sm text-ink truncate">{displayName}</div>
                      {displayEmail && (
                        <div className="text-xs text-muted truncate">{displayEmail}</div>
                      )}
                      <div className="text-xs text-ink-2 pt-1 truncate">
                        {dept.shortCode} ({profile.shift} Shift), {profile.semester}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onOpenSettings?.();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-inner text-xs font-medium text-ink hover:bg-paper-3 bg-transparent border-0 text-left cursor-pointer transition-colors"
                      >
                        <Settings size={14} aria-hidden="true" />
                        <span>Account and settings</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          switchViewMode('landing');
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-inner text-xs font-medium text-ink hover:bg-paper-3 bg-transparent border-0 text-left cursor-pointer transition-colors"
                      >
                        <Home size={14} aria-hidden="true" />
                        <span>Public landing page</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-inner text-xs font-medium text-error hover:bg-error-tint bg-transparent border-0 border-t border-rule text-left cursor-pointer mt-1 pt-2.5 transition-colors"
                      >
                        <LogOut size={14} aria-hidden="true" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Dock (strictly below md / 768px) */}
      <nav
        aria-label="Mobile workspace navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-[var(--z-sticky-nav)] grid grid-cols-5 bg-paper-2 border-t border-rule"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-[58px] px-1 border-0 bg-transparent text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
