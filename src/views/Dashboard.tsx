import { useState, useMemo, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { Play, Check, CheckCircle2, Circle, Clock, Award, Flame, ChevronDown } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/defaultData';
import { getDepartmentById } from '../data/departments';
import { LEVEL_TIERS, calculateLevelProgress } from '../utils/progression';
import { DUSK_EASE } from '../utils/motion';
import type { AppTab, DayKey, RoutineSlot, StudyTask } from '../types/routine';

interface DashboardProps {
  setTab: (tab: AppTab) => void;
  onOpenPomodoro: (target?: RoutineSlot | StudyTask | null) => void;
}

type ScheduleFilterId = 'all' | 'morning' | 'afternoon' | 'evening' | 'study';

const SCHEDULE_FILTERS: { id: ScheduleFilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Night' },
  { id: 'study', label: 'Study only' }
];

export default function Dashboard({ setTab, onOpenPomodoro }: DashboardProps) {
  const {
    profile,
    weeklyRoutine,
    completedSlots,
    toggleSlotCompleted,
    subjects,
    tasks,
    toggleTaskStatus,
    todayFocusMinutes,
    totalFocusMinutes,
    progression,
    DAYS_OF_WEEK
  } = useRoutine();

  const [activeFilter, setActiveFilter] = useState<ScheduleFilterId>('all');
  const [showRankLadder, setShowRankLadder] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());
  const dept = getDepartmentById(profile.departmentId);
  const levelInfo = calculateLevelProgress(progression.xp);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const dayKeyMap: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[now.getDay()] || 'sat';
  const todayInfo = DAYS_OF_WEEK.find((d) => d.id === todayKey);

  const todaySlots = useMemo(() => {
    const raw = weeklyRoutine[todayKey] || [];
    return [...raw].sort((a, b) => (a.start || '00:00').localeCompare(b.start || '00:00'));
  }, [weeklyRoutine, todayKey]);

  const nowMins = now.getHours() * 60 + now.getMinutes();

  let activeSlot: RoutineSlot | null = null;
  let nextSlot: RoutineSlot | null = null;
  let minutesRemaining = 0;

  for (let i = 0; i < todaySlots.length; i++) {
    const slot = todaySlots[i];
    if (!slot?.start || !slot?.end || !slot.start.includes(':')) continue;
    const [sh, sm] = slot.start.split(':').map(Number);
    const [eh, em] = slot.end.split(':').map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) continue;

    const startMins = sh * 60 + sm;
    const endMins = eh * 60 + em;
    const isCurrent =
      startMins <= endMins
        ? nowMins >= startMins && nowMins < endMins
        : nowMins >= startMins || nowMins < endMins;

    if (isCurrent) {
      activeSlot = slot;
      minutesRemaining = endMins >= nowMins ? endMins - nowMins : 24 * 60 - nowMins + endMins;
      nextSlot = todaySlots[i + 1] || null;
      break;
    }
  }

  if (!activeSlot) {
    for (let i = 0; i < todaySlots.length; i++) {
      const slot = todaySlots[i];
      if (!slot?.start || !slot.start.includes(':')) continue;
      const [sh, sm] = slot.start.split(':').map(Number);
      if (isNaN(sh) || isNaN(sm)) continue;
      if (sh * 60 + sm > nowMins) {
        nextSlot = slot;
        break;
      }
    }
  }

  const filteredSlots = useMemo(() => {
    return todaySlots.filter((slot) => {
      if (!slot?.start) return false;
      const [sh] = slot.start.split(':').map(Number);
      if (activeFilter === 'morning') return sh >= 5 && sh < 12;
      if (activeFilter === 'afternoon') return sh >= 12 && sh < 18;
      if (activeFilter === 'evening') return sh >= 18 || sh < 5;
      if (activeFilter === 'study') return slot.category === 'study' || slot.category === 'skill';
      return true;
    });
  }, [todaySlots, activeFilter]);

  const totalSlots = todaySlots.length;
  const completedCount = todaySlots.filter((s) => completedSlots.includes(s.id)).length;
  const progressRatio = totalSlots > 0 ? completedCount / totalSlots : 0;
  const progressPercent = Math.round(progressRatio * 100);

  const pendingTasks = tasks.filter((t) => t.status !== 'completed').slice(0, 5);
  const activeSubject = activeSlot ? subjects.find((s) => s.id === activeSlot?.subjectId) : null;
  const campusHoursText =
    profile.shift === '1st' ? '1st Shift classes 08:00 to 13:15' : '2nd Shift classes 13:30 to 18:00';

  return (
    <div className="space-y-8">
      {/* 1. Dusk Smoked-Glass Live Active Session Card */}
      <section className="dusk-glass p-5 sm:p-8" aria-labelledby="active-session-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-glass-apricot-bg text-glass-apricot font-medium">
                {activeSlot ? 'Current session' : 'Next upcoming'}
              </span>
              {activeSubject && (
                <span className="px-2.5 py-1 rounded-full border border-glass-rule text-glass-ink">
                  {activeSubject.code}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-glass-muted num">
                <Clock size={14} aria-hidden="true" />
                {activeSlot
                  ? `${activeSlot.start} to ${activeSlot.end}`
                  : nextSlot
                    ? `Starts at ${nextSlot.start}`
                    : 'Rest window'}
              </span>
            </div>

            <h1 id="active-session-heading" className="text-2xl sm:text-3xl font-display font-medium text-glass-ink">
              {activeSlot
                ? activeSlot.title
                : nextSlot
                  ? nextSlot.title
                  : 'All scheduled sessions completed'}
            </h1>

            {nextSlot && activeSlot && (
              <p className="text-sm text-glass-muted">
                Next up at {nextSlot.start}: {nextSlot.title}
              </p>
            )}
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-4">
            {activeSlot && (
              <div className="lg:text-right">
                <div className="text-xs text-glass-muted">Remaining in block</div>
                <div className="font-display text-3xl font-medium text-glass-apricot num leading-tight mt-0.5">
                  {minutesRemaining} min
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenPomodoro(activeSlot || null)}
                className="dusk-btn dusk-btn--primary dusk-btn--app"
              >
                <Play size={14} aria-hidden="true" />
                <span>Start focus timer</span>
              </button>

              {activeSlot && (
                <button
                  type="button"
                  onClick={() => toggleSlotCompleted(activeSlot!.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[38px] px-4 rounded-full border border-glass-rule bg-transparent text-glass-ink hover:bg-glass-ink/10 text-sm font-medium cursor-pointer transition-colors whitespace-nowrap"
                >
                  {completedSlots.includes(activeSlot.id) ? (
                    <>
                      <CheckCircle2 size={14} className="text-glass-accent" aria-hidden="true" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Mark done</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dusk Ruled Tally Strip */}
      <section
        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule border-t border-b border-rule"
        aria-label="Daily progress tally"
      >
        <div className="py-5 md:pr-6 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-muted">Schedule completion</span>
            <span className="font-display text-xl font-medium text-ink num">{progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-paper-3 overflow-hidden" aria-hidden="true">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.45, ease: DUSK_EASE }}
              className="h-full rounded-full bg-accent origin-left"
            />
          </div>
          <div className="text-xs text-ink-2 num">
            {completedCount} of {totalSlots} sessions done today
          </div>
        </div>

        <div className="py-5 md:px-6 space-y-1">
          <div className="text-xs text-muted">Today’s deep focus</div>
          <div className="font-display text-2xl font-medium text-ink num">
            {todayFocusMinutes} min
          </div>
          <div className="text-xs text-ink-2 num">
            Target: {profile.dailyGoalMinutes || 300} min
            {totalFocusMinutes > 0 ? ` (All-time: ${totalFocusMinutes} min)` : ' (5 hours)'}
          </div>
        </div>

        <div className="py-5 md:pl-6 space-y-1">
          <div className="text-xs text-muted">Active schedule template</div>
          <div className="font-display text-xl font-medium text-ink">
            {todayInfo?.name} routine
          </div>
          <div className="text-xs text-accent-2">
            {todayInfo?.defaultType === 'college'
              ? campusHoursText
              : todayInfo?.defaultType === 'weekend'
                ? `${dept.shortCode} lab and skill sprint`
                : 'Self-paced study day'}
          </div>
        </div>
      </section>

      {/* 2b. Student Rank, Score & Streak Ledger */}
      <section className="dusk-panel p-5 sm:p-6 space-y-5" aria-labelledby="student-rank-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs text-accent-2 font-medium">
              <Award size={15} aria-hidden="true" />
              <span>Student rank and score</span>
            </div>
            <h2 id="student-rank-heading" className="text-xl sm:text-2xl font-display font-medium text-ink">
              Level {levelInfo.level}: {levelInfo.title}
            </h2>
            <p className="text-xs text-muted">{levelInfo.summary}</p>
          </div>

          <div className="sm:text-right">
            <div className="text-xs text-muted">Total score</div>
            <div className="font-display text-2xl sm:text-3xl font-medium text-accent num leading-tight">
              {levelInfo.xp} XP
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <span className="text-ink-2">
              Next rank: <strong className="font-medium text-ink">{levelInfo.nextLevelTitle}</strong>
            </span>
            <span className="text-muted num">
              {levelInfo.xpNeededForNext} XP needed ({levelInfo.progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-paper-3 overflow-hidden" aria-hidden="true">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: Math.max(0.03, levelInfo.progressRatio) }}
              transition={{ duration: 0.55, ease: DUSK_EASE }}
              className="h-full rounded-full bg-accent-2 origin-left"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-rule border-t border-rule pt-4 text-center sm:text-left">
          <div className="pr-3">
            <div className="text-xs text-muted">Tasks finished</div>
            <div className="font-display text-lg sm:text-xl font-medium text-ink num mt-0.5">
              {progression.completedTasksTotal}
            </div>
          </div>
          <div className="px-3">
            <div className="text-xs text-muted">Sessions done</div>
            <div className="font-display text-lg sm:text-xl font-medium text-ink num mt-0.5">
              {progression.completedSlotsTotal}
            </div>
          </div>
          <div className="pl-3">
            <div className="text-xs text-muted inline-flex items-center gap-1">
              <Flame size={12} className="text-accent-2" aria-hidden="true" />
              <span>Study streak</span>
            </div>
            <div className="font-display text-lg sm:text-xl font-medium text-ink num mt-0.5">
              {progression.currentStreak}d
              {progression.longestStreak > 0 && (
                <span className="text-xs text-muted font-normal ml-1.5 hidden sm:inline">
                  (Best {progression.longestStreak}d)
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-rule pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-muted">
            Earn +20 XP per slot, +30 to +60 XP per task, and +35 XP per 25m focus block.
          </span>
          <button
            type="button"
            aria-expanded={showRankLadder}
            onClick={() => setShowRankLadder(!showRankLadder)}
            className="inline-flex items-center gap-1.5 text-accent font-medium bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
          >
            <span>{showRankLadder ? 'Hide rank levels' : 'View all 10 levels'}</span>
            <motion.span
              animate={{ rotate: showRankLadder ? 180 : 0 }}
              transition={{ duration: 0.2, ease: DUSK_EASE }}
              aria-hidden="true"
            >
              <ChevronDown size={14} />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showRankLadder && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: DUSK_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-rule pt-2"
            >
              {LEVEL_TIERS.map((tier) => {
                const earned = levelInfo.level >= tier.level;
                const isCurrent = levelInfo.level === tier.level;
                return (
                  <div
                    key={tier.level}
                    className={`py-2.5 border-b border-rule flex items-center justify-between gap-3 text-xs ${
                      isCurrent ? 'text-accent-2 font-medium' : earned ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full inline-flex items-center justify-center border shrink-0 ${
                          isCurrent
                            ? 'border-accent-2 bg-accent-2-tint text-accent-2'
                            : earned
                            ? 'border-accent bg-accent text-accent-ink'
                            : 'border-rule text-muted'
                        }`}
                        aria-hidden="true"
                      >
                        {earned ? <Check size={11} /> : tier.level}
                      </span>
                      <span className="truncate">
                        Level {tier.level}: {tier.title}
                      </span>
                    </span>
                    <span className="num whitespace-nowrap shrink-0">{tier.minXp} XP</span>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 3. Main Responsive Workstation Ledger (8 / 4 on desktop, balanced 2-col aside on tablet) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 space-y-4 min-w-0" aria-labelledby="today-schedule-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 id="today-schedule-heading" className="text-xl font-display font-medium text-ink">
                Today’s schedule
              </h2>
              <p className="text-xs text-muted mt-0.5">
                {todayInfo?.name}, {dept.shortCode} {profile.semester} ({profile.shift} Shift)
              </p>
            </div>

            <motion.div
              layoutScroll
              className="inline-flex items-center gap-1 p-1 rounded-full border border-rule bg-paper-2 overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter today’s schedule"
            >
              {SCHEDULE_FILTERS.map((filter) => {
                const selected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-medium bg-transparent border-0 cursor-pointer whitespace-nowrap transition-colors ${selected ? 'text-accent-ink' : 'text-muted hover:text-ink'
                      }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="dashFilterPill"
                        transition={{ duration: 0.24, ease: DUSK_EASE }}
                        className="absolute inset-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {filteredSlots.length === 0 ? (
            <div className="dusk-panel p-8 space-y-3 text-center">
              <p className="text-sm font-medium text-ink">No slots match this window.</p>
              <p className="text-xs text-muted">
                Switch back to All to see all {totalSlots} blocks for {todayInfo?.name}.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="dusk-btn dusk-btn--app"
                >
                  Show all slots
                </button>
              </div>
            </div>
          ) : (
            <div className="dusk-panel divide-y divide-rule overflow-hidden">
              {filteredSlots.map((slot) => {
                const isCompleted = completedSlots.includes(slot.id);
                const isCurrent = activeSlot !== null && activeSlot.id === slot.id;
                const subject = subjects.find((s) => s.id === slot.subjectId);

                return (
                  <div
                    key={slot.id}
                    className={`px-3.5 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${isCurrent
                      ? 'bg-accent-2-tint'
                      : isCompleted
                        ? 'opacity-65'
                        : 'hover:bg-paper-3/60'
                      }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleSlotCompleted(slot.id)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border-0 text-muted hover:text-accent cursor-pointer shrink-0 transition-colors"
                        aria-label={isCompleted ? `Mark ${slot.title} incomplete` : `Mark ${slot.title} complete`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={18} className="text-accent" aria-hidden="true" />
                        ) : (
                          <Circle size={18} aria-hidden="true" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span
                            className={`text-sm font-medium ${isCompleted ? 'line-through text-muted' : 'text-ink'
                              }`}
                          >
                            {slot.title}
                          </span>
                          {subject && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-paper-3 text-ink-2 border border-rule">
                              {subject.code}
                            </span>
                          )}
                          {isCurrent && (
                            <span className="text-xs font-medium text-accent-2">Active now</span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted mt-0.5 num">
                          <span>
                            {slot.start} to {slot.end}
                          </span>
                          <span>{CATEGORY_LABELS[slot.category]}</span>
                        </div>
                      </div>
                    </div>

                    {(slot.category === 'study' || slot.category === 'skill') && (
                      <button
                        type="button"
                        onClick={() => onOpenPomodoro(slot)}
                        className="dusk-btn dusk-btn--app shrink-0"
                        aria-label={`Start focus timer for ${slot.title}`}
                      >
                        <Play size={12} aria-hidden="true" />
                        <span className="hidden sm:inline">Focus</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => setTab('routine')}
              className="dusk-btn dusk-btn--app"
            >
              Manage 7-day schedule
            </button>
          </div>
        </section>

        {/* Right 4 Cols on desktop, side-by-side 2 cols on tablet */}
        <aside className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 min-w-0">
          <section className="dusk-panel p-5 space-y-4" aria-labelledby="dash-tasks-heading">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-rule">
              <h2 id="dash-tasks-heading" className="text-md font-display font-medium text-ink">
                Target study tasks
              </h2>
              <button
                type="button"
                onClick={() => setTab('tasks')}
                className="text-xs text-accent hover:underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
              >
                View all ({tasks.length})
              </button>
            </div>

            {pendingTasks.length === 0 ? (
              <div className="py-4 space-y-2 text-center">
                <p className="text-xs text-muted">All tasks completed.</p>
                <button
                  type="button"
                  onClick={() => setTab('tasks')}
                  className="dusk-btn dusk-btn--app"
                >
                  Add study task
                </button>
              </div>
            ) : (
              <ul className="list-none m-0 p-0 divide-y divide-rule">
                {pendingTasks.map((task) => {
                  const sub = subjects.find((s) => s.id === task.subjectId);
                  return (
                    <li key={task.id} className="py-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleTaskStatus(task.id)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-transparent border-0 text-muted hover:text-accent cursor-pointer shrink-0"
                          aria-label={`Complete task ${task.title}`}
                        >
                          <Circle size={15} aria-hidden="true" />
                        </button>
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-ink truncate">{task.title}</div>
                          <div className="text-xs text-muted flex items-center gap-2 mt-0.5">
                            {sub && <span>{sub.code}</span>}
                            <span>{task.dueDate}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPomodoro(task)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-rule bg-paper-3 text-ink hover:border-accent cursor-pointer shrink-0"
                        aria-label={`Start Pomodoro for ${task.title}`}
                        title="Start focus timer"
                      >
                        <Play size={12} aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="dusk-panel p-5 space-y-4" aria-labelledby="dash-subjects-heading">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-rule">
              <h2 id="dash-subjects-heading" className="text-md font-display font-medium text-ink">
                {dept.shortCode} subjects
              </h2>
              <button
                type="button"
                onClick={() => setTab('subjects')}
                className="text-xs text-accent hover:underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
              >
                Manage
              </button>
            </div>

            <ul className="list-none m-0 p-0 divide-y divide-rule">
              {subjects.map((sub) => (
                <li key={sub.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-ink whitespace-nowrap">{sub.code}</span>
                  <span className="text-muted truncate text-right">{sub.name}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
