import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { useRoutine } from '../context/useRoutine';
import {
  Play,
  Check,
  Clock,
  CheckCircle2,
  Circle,
  Calendar,
  ArrowRight,
  Sun,
  School,
  Moon,
  GripVertical,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Flame,
  Zap
} from 'lucide-react';

export default function Dashboard({ setTab, onOpenPomodoro }) {
  const {
    weeklyRoutine,
    completedSlots,
    toggleSlotCompleted,
    subjects,
    tasks,
    toggleTaskStatus,
    moveTask,
    todayFocusMinutes,
    profile,
    currentUser,
    DAYS_OF_WEEK
  } = useRoutine();

  const [activeFilter, setActiveFilter] = useState('all'); // all, morning, afternoon, evening, study

  // Current day calculation
  const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[new Date().getDay()] || 'sat';
  const todayInfo = DAYS_OF_WEEK.find((d) => d.id === todayKey);

  // Sort slots safely
  const todaySlots = useMemo(() => {
    const raw = weeklyRoutine[todayKey] || [];
    return [...raw].sort((a, b) => {
      const aStart = a?.start || '00:00';
      const bStart = b?.start || '00:00';
      return aStart.localeCompare(bStart);
    });
  }, [weeklyRoutine, todayKey]);

  // Find Current Active Slot and Next Slot
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();

  let activeSlot = null;
  let nextSlot = null;
  let minutesRemaining = 0;

  for (let i = 0; i < todaySlots.length; i++) {
    const slot = todaySlots[i];
    if (!slot?.start || !slot?.end || typeof slot.start !== 'string' || !slot.start.includes(':')) {
      continue;
    }
    const [sh, sm] = slot.start.split(':').map(Number);
    const [eh, em] = slot.end.split(':').map(Number);
    if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) continue;

    const startMins = sh * 60 + sm;
    const endMins = eh * 60 + em;

    const isCurrent = startMins <= endMins
      ? nowMins >= startMins && nowMins < endMins
      : nowMins >= startMins || nowMins < endMins;

    if (isCurrent) {
      activeSlot = slot;
      minutesRemaining = endMins >= nowMins ? endMins - nowMins : 0;
      nextSlot = todaySlots[i + 1] || null;
      break;
    }
  }

  // If no slot is active, pick next upcoming slot
  if (!activeSlot) {
    for (let i = 0; i < todaySlots.length; i++) {
      const slot = todaySlots[i];
      if (!slot?.start || typeof slot.start !== 'string' || !slot.start.includes(':')) continue;
      const [sh, sm] = slot.start.split(':').map(Number);
      if (isNaN(sh) || isNaN(sm)) continue;
      const startMins = sh * 60 + sm;
      if (startMins > nowMins) {
        nextSlot = slot;
        break;
      }
    }
  }

  // Filter slots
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

  // Progress metrics
  const totalSlots = todaySlots.length;
  const completedCount = todaySlots.filter((s) => completedSlots.includes(s.id)).length;
  const progressPercent = totalSlots > 0 ? Math.round((completedCount / totalSlots) * 100) : 0;

  // Active pending tasks
  const pendingTasks = tasks.filter((t) => t.status !== 'completed').slice(0, 4);

  const handleSlotDone = (slotId) => {
    const isNowDone = !completedSlots.includes(slotId);
    toggleSlotCompleted(slotId);
    if (isNowDone) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#10b981', '#38bdf8', '#fbbf24']
        });
      } catch {
        // ignore
      }
    }
  };

  const handleTaskDone = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    const willBeDone = task && task.status !== 'completed';
    toggleTaskStatus(taskId);
    if (willBeDone) {
      try {
        confetti({
          particleCount: 35,
          spread: 50,
          origin: { y: 0.8 },
          colors: ['#10b981', '#a855f7', '#38bdf8']
        });
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* 0. Student Academic Identity Bar */}
      {/* 0. Student Academic Identity Hero Card */}
      <section className="clean-card p-4 sm:p-5 border-[var(--surface-border-strong)] bg-gradient-to-r from-[var(--surface-card)] via-[var(--surface-card)] to-emerald-500/5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)]">
                {currentUser?.name || profile?.name || 'Polytechnic Student'}
              </h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                profile?.shift === 'morning'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                  : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
              }`}>
                {profile?.shift === 'morning' ? '🌅 1st Shift (08:00 AM – 01:15 PM)' : '☀️ 2nd Shift (01:30 PM – 06:00 PM)'}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                profile?.isIrregular || profile?.studentStatus === 'irregular'
                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
              }`}>
                {profile?.isIrregular || profile?.studentStatus === 'irregular' ? '⚠️ Irregular Student' : '🎓 Regular Student'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-[var(--text-main)]">{profile?.polytechnic || 'Polytechnic Institute'}</span>
              <span>•</span>
              <span className="text-[var(--text-main)] font-medium">{profile?.department || 'Computer Science & Technology (CST)'}</span>
              <span>•</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{profile?.semester || '4th Semester'}</span>
              <span>•</span>
              <span className="font-mono text-[var(--text-muted)]">Target GPA: {profile?.targetGpa || '3.80'}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 1. Hero Spotlight: Active Focus Session */}
      <section className="clean-card p-5 sm:p-6 border-[var(--surface-border-strong)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="badge-minimal text-[var(--text-main)] font-semibold border-[var(--surface-border-strong)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {activeSlot ? 'Current Session' : 'Next Up'}
              </span>
              {activeSlot && (
                <span className="text-xs text-[var(--text-muted)] font-mono">
                  {minutesRemaining} min remaining
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)]">
              {activeSlot ? activeSlot.title : (nextSlot ? nextSlot.title : 'All scheduled sessions completed')}
            </h2>

            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {activeSlot ? `${activeSlot.start} – ${activeSlot.end}` : (nextSlot ? `Starts at ${nextSlot.start}` : 'Rest time')}
              </span>
              {nextSlot && activeSlot && (
                <span>• Next: {nextSlot.title} ({nextSlot.start})</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:self-auto self-start">
            <button
              onClick={() => onOpenPomodoro()}
              className="btn-primary"
            >
              <Play size={14} fill="currentColor" />
              <span>Start Focus Timer</span>
            </button>

            {activeSlot && (
              <button
                onClick={() => handleSlotDone(activeSlot.id)}
                className="btn-secondary"
                title="Mark session as finished"
              >
                {completedSlots.includes(activeSlot.id) ? (
                  <>
                    <CheckCircle2 size={15} className="text-emerald-400" />
                    <span>Completed</span>
                  </>
                ) : (
                  <>
                    <Check size={15} />
                    <span>Mark Done</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Metrics & 7-Day Study Heatmap Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="clean-card p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-2">
            <span>Schedule Completion</span>
            <span className="font-mono font-medium text-[var(--text-main)]">{progressPercent}%</span>
          </div>
          <div className="w-full bg-[var(--surface-border)] h-2 rounded-full overflow-hidden mb-1">
            <div
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="text-[11px] text-[var(--text-subtle)] font-mono">
            {completedCount} of {totalSlots} sessions completed today
          </div>
        </div>

        <div className="clean-card p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-2">
            <span className="flex items-center gap-1.5">
              <Flame size={14} className="text-amber-500" />
              <span>Deep Focus Track</span>
            </span>
            <Clock size={14} />
          </div>
          <div className="text-xl font-bold text-[var(--text-main)] font-mono">
            {todayFocusMinutes} <span className="text-xs font-normal text-[var(--text-muted)]">minutes</span>
          </div>
          <div className="text-[11px] text-[var(--text-subtle)] font-mono">
            Daily Target: 300 min (5h)
          </div>
        </div>

        <div className="clean-card p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
            <span className="flex items-center gap-1">
              <Sparkles size={13} className="text-emerald-500" />
              <span>7-Day Academic Streak</span>
            </span>
            <span className="text-[10px] font-mono text-emerald-500 font-bold">Active</span>
          </div>
          
          {/* Mini 7-day streak heatmap blocks */}
          <div className="flex items-center justify-between gap-1 py-1">
            {DAYS_OF_WEEK.map((d) => {
              const isToday = d.id === todayKey;
              const hasSlots = (weeklyRoutine[d.id] || []).length > 0;
              return (
                <div key={d.id} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold transition-all ${
                      isToday
                        ? 'bg-emerald-500 text-black shadow-xs ring-2 ring-emerald-500/30'
                        : hasSlots
                        ? 'bg-[var(--surface-card-hover)] border border-[var(--surface-border)] text-[var(--text-muted)]'
                        : 'bg-[var(--surface-border)] text-[var(--text-subtle)] opacity-40'
                    }`}
                  >
                    {(d.shortName || d.name || '').charAt(0)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-[10px] text-[var(--text-subtle)] flex items-center justify-between font-mono">
            <span>{todayInfo?.name} Routine</span>
            <span>{todaySlots.length} periods</span>
          </div>
        </div>
      </section>

      {/* 3. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Schedule Timeline */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[var(--text-main)]">
                Today's Schedule
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                {todayInfo?.name} • {profile?.department || 'Polytechnic Technology'} ({profile?.semester || 'Semester'})
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'All' },
                { id: 'morning', label: 'Morning', icon: Sun },
                { id: 'afternoon', label: 'Afternoon', icon: School },
                { id: 'evening', label: 'Night', icon: Moon },
                { id: 'study', label: 'Study Only' }
              ].map((filter) => {
                const Icon = filter.icon;
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-xs'
                        : 'border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                    }`}
                  >
                    {Icon && <Icon size={12} className={isActive ? 'text-[var(--accent-primary-text)]' : 'text-[var(--text-muted)]'} />}
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slots List */}
          <div className="space-y-2">
            {filteredSlots.length === 0 ? (
              <div className="clean-card p-8 text-center text-xs text-[var(--text-muted)]">
                No slots match the selected filter.
              </div>
            ) : (
              filteredSlots.map((slot) => {
                const isCompleted = completedSlots.includes(slot.id);
                const isCurrent = activeSlot && activeSlot.id === slot.id;
                const subject = subjects.find((s) => s.id === slot.subjectId);

                return (
                  <div
                    key={slot.id}
                    className={`clean-card p-3 sm:p-3.5 flex items-center justify-between gap-3 transition-all ${
                      isCurrent
                        ? 'border-[var(--accent-primary)] bg-[var(--surface-card-hover)] shadow-sm'
                        : isCompleted
                        ? 'opacity-60 bg-[var(--surface-card)]'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Completion Checkmark */}
                      <button
                        onClick={() => handleSlotDone(slot.id)}
                        className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer shrink-0"
                        title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={18} className="text-emerald-500" />
                        ) : (
                          <Circle size={18} className="text-slate-400 dark:text-slate-500 hover:text-emerald-500 transition-colors" />
                        )}
                      </button>

                      {/* Time interval */}
                      <div className="font-mono text-xs text-[var(--text-muted)] w-24 shrink-0 font-medium">
                        {slot.start} – {slot.end}
                      </div>

                      {/* Title & Subject Code */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-semibold truncate ${isCompleted ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-main)]'}`}>
                            {slot.title}
                          </span>
                          {subject && (
                            <span className="pill-code">
                              {subject.code}
                            </span>
                          )}
                          {isCurrent && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                              Active Now
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Quick action: timer for study slot */}
                    {(slot.category === 'study' || slot.category === 'skill') && (
                      <button
                        onClick={() => onOpenPomodoro(slot)}
                        className="p-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-main)] hover:border-[var(--surface-border-strong)] hover:bg-[var(--surface-card-hover)] transition-all cursor-pointer shrink-0 shadow-2xs"
                        title="Start focus timer for this session"
                      >
                        <Play size={13} fill="currentColor" className="text-emerald-600 dark:text-emerald-400" />
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setTab('routine')}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 transition-colors cursor-pointer font-medium"
            >
              <span>Manage full 7-day schedule</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </section>

        {/* Right 1 Col: Urgent Tasks & CST Subjects */}
        <section className="space-y-6">
          {/* Urgent Tasks */}
          <div className="clean-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Target Study Tasks
              </h3>
              <button
                onClick={() => setTab('tasks')}
                className="text-[11px] text-[var(--text-subtle)] hover:text-[var(--text-main)] font-medium"
              >
                View all ({tasks.length})
              </button>
            </div>

            <div className="space-y-2">
              {pendingTasks.length === 0 ? (
                <div className="text-xs text-[var(--text-muted)] py-4 text-center">
                  All tasks completed! Enjoy your day.
                </div>
              ) : (
                pendingTasks.map((task, idx) => (
                  <div
                    key={task.id}
                    className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {/* Grip dots & position control */}
                      <div className="flex items-center gap-0.5 text-[var(--text-muted)] shrink-0">
                        <GripVertical size={13} className="opacity-40" />
                        <div className="flex flex-col -space-y-1">
                          <button
                            type="button"
                            onClick={() => moveTask(task.id, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 text-[var(--text-muted)] hover:text-[var(--text-main)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                            title="Move task up"
                          >
                            <ChevronUp size={10} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveTask(task.id, 'down')}
                            disabled={idx === pendingTasks.length - 1}
                            className="p-0.5 text-[var(--text-muted)] hover:text-[var(--text-main)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                            title="Move task down"
                          >
                            <ChevronDown size={10} />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => handleTaskDone(task.id)}
                        className="text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
                      >
                        <Circle size={14} />
                      </button>
                      <span className="text-xs text-[var(--text-main)] truncate font-medium">
                        {task.title}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenPomodoro(task)}
                      className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1 cursor-pointer shrink-0"
                      title="Focus on this task"
                    >
                      <Play size={11} fill="currentColor" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Academic Subjects */}
          <div className="clean-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {profile?.semester || 'Semester'} Subjects
              </h3>
              <button
                onClick={() => setTab('subjects')}
                className="text-[11px] text-[var(--text-subtle)] hover:text-[var(--text-main)] font-medium"
              >
                Manage
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {subjects.map((sub) => (
                <div
                  key={sub.id}
                  className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="pill-code">
                      {sub.code}
                    </span>
                    {sub.isReferred && (
                      <span className="text-[9px] px-1 py-0.2 rounded bg-rose-500/20 text-rose-400 font-bold border border-rose-500/30">
                        Referred
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-[var(--text-main)] truncate text-[11px]" title={sub.name}>
                    {sub.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
