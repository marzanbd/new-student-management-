import { useState, useEffect } from 'react';
import { Award, Lock } from 'lucide-react';
import { useRoutine } from '../context/useRoutine';
import { getDepartmentById } from '../data/departments';
import { calculateLevelProgress } from '../utils/progression';
import type { AppTab, DayKey } from '../types/routine';

interface HeaderProps {
  currentTab?: AppTab;
  onOpenSettings?: () => void;
}

export default function Header({ currentTab = 'dashboard', onOpenSettings }: HeaderProps) {
  const {
    profile,
    currentUser,
    todayFocusMinutes,
    weeklyRoutine,
    progression,
    DAYS_OF_WEEK
  } = useRoutine();
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  const dayKeyMap: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[now.getDay()] || 'sat';
  const todayInfo = DAYS_OF_WEEK.find((d) => d.id === todayKey);

  const nowMins = now.getHours() * 60 + now.getMinutes();
  const todaySlots = weeklyRoutine[todayKey] || [];

  const activeSlot = todaySlots.find((slot) => {
    if (!slot?.start || !slot?.end || !slot.start.includes(':')) return false;
    const [sh, sm] = slot.start.split(':').map(Number);
    const [eh, em] = slot.end.split(':').map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) return false;
    const startMins = sh * 60 + sm;
    const endMins = eh * 60 + em;
    return startMins <= endMins
      ? nowMins >= startMins && nowMins < endMins
      : nowMins >= startMins || nowMins < endMins;
  });

  const dept = getDepartmentById(profile.departmentId);
  const displayName = currentUser?.name || profile.name || 'Polytechnic Student';
  const dailyGoal = Number(profile.dailyGoalMinutes) || 300;
  const focusRatio = Math.min(1, Math.max(0, todayFocusMinutes / dailyGoal));
  const focusPercent = Math.round(focusRatio * 100);
  const isDashboard = currentTab === 'dashboard';
  const levelInfo = calculateLevelProgress(progression.xp);

  return (
    <div className="bg-paper-2 border-b border-rule">
      <div className="container py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 gap-y-1 text-xs min-w-0">
          <span className="font-medium text-sm text-ink">{displayName}</span>
          <span className="inline-flex items-center gap-1.5 text-ink-2">
            <span>
              {dept.shortCode} ({profile.shift} Shift), {profile.semester}
            </span>
            {profile.profileLocked && (
              <Lock size={12} className="text-accent-2 shrink-0" aria-label="Academic track locked" />
            )}
          </span>
          <span className="text-muted hidden sm:inline">{profile.polytechnic}</span>
          <span className="text-muted">
            {dateStr} ({todayInfo?.name})
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-accent-2 num">
            <Award size={13} aria-hidden="true" />
            <span>
              Level {levelInfo.level} ({levelInfo.xp} XP)
            </span>
          </span>
          <button
            type="button"
            onClick={() => onOpenSettings?.()}
            className="text-accent underline bg-transparent border-0 p-0 cursor-pointer num"
          >
            Target GPA {profile.targetGpa || '3.85'}
          </button>
        </div>

        {!isDashboard && (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {activeSlot && (
              <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-accent-2-tint text-accent-2 max-w-full">
                <span className="font-medium shrink-0">Now:</span>
                <span className="truncate max-w-[180px] sm:max-w-[220px]">{activeSlot.title}</span>
              </div>
            )}

            <div className="flex items-center gap-3 min-w-[200px] flex-1 sm:flex-initial">
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-muted">Daily focus</span>
                  <span className="font-medium text-ink num">
                    {todayFocusMinutes} / {dailyGoal} min ({focusPercent}%)
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-paper-3 overflow-hidden" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-accent transition-transform duration-300 origin-left"
                    style={{ transform: `scaleX(${focusRatio})` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
