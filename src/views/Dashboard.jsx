import { useState, useEffect, useMemo } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  CheckCircle2,
  Clock,
  BookOpen,
  Play,
  ArrowRight,
  Flame,
  Target,
  Plus
} from 'lucide-react';
import Timeline from '../components/Timeline';

export default function Dashboard({ setTab, onOpenPomodoro }) {
  const {
    weeklyRoutine,
    completedSlots,
    toggleSlotDone,
    subjects,
    tasks,
    updateTask,
    dailyGoal,
    todayFocusMinutes,
    DAYS_OF_WEEK
  } = useRoutine();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Today's routine key
  const todayKey = useMemo(() => {
    const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return dayKeyMap[currentTime.getDay()];
  }, [currentTime]);

  const todayInfo = useMemo(() => {
    return DAYS_OF_WEEK.find(d => d.id === todayKey);
  }, [DAYS_OF_WEEK, todayKey]);

  const todaySlots = useMemo(() => {
    return weeklyRoutine[todayKey] || [];
  }, [weeklyRoutine, todayKey]);

  // Minutes from midnight
  const nowMins = currentTime.getHours() * 60 + currentTime.getMinutes();

  // Find active slot & next slot
  const { activeSlot, nextSlot, activeSlotRemaining } = useMemo(() => {
    let active = null;
    let next = null;
    let remainingMins = 0;

    for (let i = 0; i < todaySlots.length; i++) {
      const slot = todaySlots[i];
      if (!slot?.start || !slot?.end || typeof slot.start !== 'string' || !slot.start.includes(':')) {
        continue;
      }
      const [sh, sm] = slot.start.split(':').map(Number);
      const [eh, em] = slot.end.split(':').map(Number);
      if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) continue;
      const sMins = sh * 60 + sm;
      const eMins = eh * 60 + em;

      const isCurrent = sMins <= eMins
        ? (nowMins >= sMins && nowMins < eMins)
        : (nowMins >= sMins || nowMins < eMins);

      if (isCurrent) {
        active = slot;
        next = todaySlots[i + 1] || null;
        remainingMins = Math.max(0, eMins - nowMins);
        break;
      } else if (sMins > nowMins && !next) {
        next = slot;
      }
    }

    return { activeSlot: active, nextSlot: next, activeSlotRemaining: remainingMins };
  }, [todaySlots, nowMins]);

  // Today routine completion percentage
  const routineProgress = useMemo(() => {
    if (todaySlots.length === 0) return 0;
    const completedCount = todaySlots.filter(s => completedSlots.includes(s.id)).length;
    return Math.round((completedCount / todaySlots.length) * 100);
  }, [todaySlots, completedSlots]);

  // Pending tasks
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').slice(0, 4);

  return (
    <div className="space-y-6 pb-20 lg:pb-6 fade-in">
      {/* ─── Hero Overview Card ─── */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 md:p-8 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-slate-900/60 border border-indigo-500/20 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="glass-pill text-indigo-400 border-indigo-500/30">
                <Flame size={14} className="text-amber-400" /> Focus Streak: Active
              </span>
              <span className="text-xs font-bold text-slate-400">
                Today: {todayInfo?.fullBangla} ({todayInfo?.english})
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {routineProgress === 100
                ? "All caught up! Excellent work today! 🎉"
                : routineProgress > 50
                ? "Halfway done! Keep the momentum! 🚀"
                : "Time to dive into today's schedule! 📚"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-300 mt-1 max-w-xl">
              Stay consistent with your 4th Semester syllabus. High focus leads to top results in board exams.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => onOpenPomodoro?.()}
              className="btn-primary cursor-pointer text-sm shadow-indigo-500/30"
            >
              <Play size={16} /> Start Focus Timer
            </button>
            <button
              onClick={() => setTab('routine')}
              className="btn-secondary cursor-pointer text-sm"
            >
              Full Routine <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Quick Progress Bar */}
        <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-white/10">
          <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
            <span>Today's Routine Completion</span>
            <span>{routineProgress}% Completed</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${routineProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* ─── Metric Stat Cards Grid ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Routine Slots Done */}
        <div className="glass-panel p-5 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold mb-3">
            <span>ROUTINE SLOTS</span>
            <CheckCircle2 size={18} className="text-indigo-500" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              {todaySlots.filter(s => completedSlots.includes(s.id)).length}
              <span className="text-lg text-slate-400 font-normal"> / {todaySlots.length}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Checked today</p>
          </div>
        </div>

        {/* Stat 2: Pomodoro Focus Time */}
        <div className="glass-panel p-5 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold mb-3">
            <span>FOCUS MINUTES</span>
            <Clock size={18} className="text-amber-500" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              {todayFocusMinutes}
              <span className="text-lg text-slate-400 font-normal"> min</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pomodoro sessions</p>
          </div>
        </div>

        {/* Stat 3: Total Subjects */}
        <div className="glass-panel p-5 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold mb-3">
            <span>SUBJECTS</span>
            <BookOpen size={18} className="text-emerald-500" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              {subjects.length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Semester 4 syllabus</p>
          </div>
        </div>

        {/* Stat 4: Pending Tasks */}
        <div className="glass-panel p-5 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold mb-3">
            <span>TASKS DUE</span>
            <Target size={18} className="text-purple-500" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
              {tasks.filter(t => t.status !== 'Completed').length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Goal target: {dailyGoal} / day
            </p>
          </div>
        </div>
      </div>

      {/* ─── Active Slot & Next Slot Spotlight ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Active Now Card */}
        <div className="glass-panel p-6 rounded-3xl border-indigo-500/30 relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-500 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
              CURRENT CLASS / ACTIVITY
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">
              {activeSlot ? `${activeSlotRemaining} min remaining` : 'Free buffer'}
            </span>
          </div>

          {activeSlot ? (
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                {activeSlot.title}
              </div>
              <p className="text-sm text-indigo-500 dark:text-indigo-400 font-semibold mb-4">
                ⏰ {activeSlot.start} – {activeSlot.end} ({activeSlot.category})
              </p>
              <button
                onClick={() => toggleSlotDone(activeSlot.id)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  completedSlots.includes(activeSlot.id)
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                }`}
              >
                <CheckCircle2 size={16} />
                {completedSlots.includes(activeSlot.id) ? 'Completed for Today!' : 'Mark Current Slot Done'}
              </button>
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                No active slot right now. Check your schedule or take a break! 🍵
              </p>
            </div>
          )}
        </div>

        {/* Up Next Card */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <ArrowRight size={14} /> UP NEXT
            </span>
            <span className="text-xs font-semibold text-slate-400">Next Slot</span>
          </div>

          {nextSlot ? (
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                {nextSlot.title}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-4">
                ⏰ Starts at {nextSlot.start} – {nextSlot.end}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span className="glass-pill">{nextSlot.category}</span>
              </div>
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                No further slots scheduled for today. Great job! 🌙
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ─── Two Column Split: Today's Timeline & Tasks ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Today's Routine Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Today's Schedule ({todayInfo?.fullBangla})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {todaySlots.length} scheduled periods • Click checkmark when completed
              </p>
            </div>
            <button
              onClick={() => setTab('routine')}
              className="text-xs font-bold text-indigo-500 hover:text-indigo-600 transition-colors flex items-center gap-1 cursor-pointer"
            >
              Manage Routine <ArrowRight size={14} />
            </button>
          </div>

          <Timeline
            slots={todaySlots}
            activeSlotId={activeSlot?.id}
            completedSlots={completedSlots}
            onToggleDone={toggleSlotDone}
            canEdit={false}
          />
        </div>

        {/* Right 1 Col: Urgent Tasks & Subjects Quick Access */}
        <div className="space-y-6">
          {/* Quick Task List */}
          <div className="glass-panel p-5 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                Urgent Tasks
              </h4>
              <button
                onClick={() => setTab('tasks')}
                className="text-xs font-bold text-indigo-500 hover:underline cursor-pointer"
              >
                View All ({tasks.length})
              </button>
            </div>

            {pendingTasks.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                No pending tasks. You are all caught up! 🎉
              </p>
            ) : (
              <div className="space-y-2.5">
                {pendingTasks.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-2xl glass-card flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white truncate">
                        {t.title}
                      </div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        {t.subjectName} • {t.priority}
                      </span>
                    </div>
                    <button
                      onClick={() => updateTask(t.id, { status: 'Completed' })}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all cursor-pointer flex-shrink-0"
                      title="Mark Complete"
                    >
                      <CheckCircle2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setTab('tasks')}
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-white/10 text-xs font-bold text-slate-500 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-500 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Plus size={15} /> Add New Task
            </button>
          </div>

          {/* Subjects Overview */}
          <div className="glass-panel p-5 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                Semester 4 Subjects
              </h4>
              <button
                onClick={() => setTab('subjects')}
                className="text-xs font-bold text-indigo-500 hover:underline cursor-pointer"
              >
                Manage
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {subjects.slice(0, 6).map((sub) => (
                <div
                  key={sub.id}
                  className="p-2.5 rounded-2xl glass-card flex items-center gap-2 text-xs"
                  style={{ borderLeft: `3px solid ${sub.color}` }}
                >
                  <span className="text-base">{sub.icon || '📚'}</span>
                  <div className="min-w-0">
                    <span className="font-bold block truncate text-slate-900 dark:text-white">
                      {sub.code || sub.name}
                    </span>
                    <span className="text-[10px] text-slate-400 block truncate">
                      {sub.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
