import { useState, useMemo, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { getDepartmentById } from '../data/departments';
import { calculateLevelProgress, getTaskXpReward } from '../utils/progression';
import { Plus, Trash2, Play, CheckCircle2, Circle, X, Award } from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';
import type { StudyTask, TaskPriority } from '../types/routine';

interface TasksViewProps {
  onOpenPomodoroForTask: (task: StudyTask) => void;
}

type TaskFilterId = 'pending' | 'urgent' | 'completed' | 'all';

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low'
};

export default function TasksView({ onOpenPomodoroForTask }: TasksViewProps) {
  const { profile, tasks, addTask, deleteTask, toggleTaskStatus, subjects, progression } = useRoutine();
  const dept = getDepartmentById(profile.departmentId);
  const levelInfo = calculateLevelProgress(progression.xp);

  const [activeFilter, setActiveFilter] = useState<TaskFilterId>('pending');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState('Today');
  const [pomodorosEstimated, setPomodorosEstimated] = useState(2);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const counts = useMemo(() => {
    const pending = tasks.filter((t) => t.status !== 'completed').length;
    const urgent = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'completed').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    return { pending, urgent, completed, all: tasks.length };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (activeFilter === 'pending') return task.status !== 'completed';
      if (activeFilter === 'completed') return task.status === 'completed';
      if (activeFilter === 'urgent') return task.priority === 'urgent' && task.status !== 'completed';
      return true;
    });
  }, [tasks, activeFilter]);

  const handleCreateTask = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      subjectId: subjectId || null,
      priority,
      dueDate,
      pomodorosEstimated: Number(pomodorosEstimated) || 2
    });
    setTitle('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <section className="dusk-panel p-5 sm:p-6 space-y-5" aria-labelledby="tasks-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 id="tasks-heading" className="text-2xl font-display font-medium text-ink">
              Study task backlog
            </h1>
            <p className="text-xs text-muted mt-1">
              Complete {dept.shortCode} assignments to earn XP and raise your rank.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-2 num">
              <Award size={14} aria-hidden="true" />
              <span>
                Level {levelInfo.level} ({levelInfo.xp} XP)
              </span>
            </span>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="dusk-btn dusk-btn--primary dusk-btn--app"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Create task</span>
            </button>
          </div>
        </div>

        <motion.div
          layoutScroll
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-rule pt-4"
          role="tablist"
          aria-label="Task status filters"
        >
          {(
            [
              { id: 'pending', label: 'Pending', count: counts.pending },
              { id: 'urgent', label: 'Urgent', count: counts.urgent },
              { id: 'completed', label: 'Completed', count: counts.completed },
              { id: 'all', label: 'All tasks', count: counts.all }
            ] as const
          ).map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium bg-transparent border cursor-pointer shrink-0 transition-colors whitespace-nowrap ${isActive
                  ? 'text-accent-ink border-transparent'
                  : 'text-muted border-rule hover:text-ink'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="taskFilterPill"
                    transition={{ duration: 0.24, ease: DUSK_EASE }}
                    className="absolute inset-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 num">
                  {f.label} ({f.count})
                </span>
              </button>
            );
          })}
        </motion.div>
      </section>

      {filteredTasks.length === 0 ? (
        <div className="dusk-panel p-10 text-center space-y-3">
          <p className="text-sm font-medium text-ink">No study tasks in this view.</p>
          <p className="text-xs text-muted">
            Add an assignment or lab target to launch Pomodoro sessions directly from it.
          </p>
          <div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="dusk-btn dusk-btn--primary dusk-btn--app"
            >
              Create task
            </button>
          </div>
        </div>
      ) : (
        <div className="dusk-panel divide-y divide-rule overflow-hidden">
          {filteredTasks.map((task) => {
            const isCompleted = task.status === 'completed';
            const subject = subjects.find((s) => s.id === task.subjectId);

            return (
              <div
                key={task.id}
                className={`px-3.5 sm:px-5 py-4 flex items-center justify-between gap-3 hover:bg-paper-3/60 transition-colors ${isCompleted ? 'opacity-65' : ''
                  }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleTaskStatus(task.id)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-transparent border-0 text-muted hover:text-accent cursor-pointer shrink-0"
                    aria-label={isCompleted ? `Reopen ${task.title}` : `Complete ${task.title}`}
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
                        {task.title}
                      </span>
                      {subject && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-paper-3 text-ink-2 border border-rule">
                          {subject.code}
                        </span>
                      )}
                      {task.priority === 'urgent' && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-accent-2-tint text-accent-2 font-medium">
                          Urgent
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 text-xs text-muted mt-0.5 num">
                      <span>Due: {task.dueDate}</span>
                      <span>
                        {task.pomodorosCompleted || 0} / {task.pomodorosEstimated || 2} Pomodoros
                      </span>
                      {task.priority !== 'urgent' && <span>{PRIORITY_LABELS[task.priority]}</span>}
                      <span className={task.xpAwarded ? 'text-accent' : 'text-accent-2'}>
                        {task.xpAwarded
                          ? 'XP earned'
                          : `+${getTaskXpReward(task.priority)} XP`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!isCompleted && (
                    <button
                      type="button"
                      onClick={() => onOpenPomodoroForTask(task)}
                      className="dusk-btn dusk-btn--app"
                      aria-label={`Start focus timer for ${task.title}`}
                    >
                      <Play size={12} aria-hidden="true" />
                      <span className="hidden sm:inline">Focus</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-muted hover:text-error hover:border-error cursor-pointer transition-colors"
                    aria-label={`Delete ${task.title}`}
                    title="Delete task"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="task-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: DUSK_EASE }}
              className="dusk-panel w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
                <h2 id="task-modal-title" className="text-lg font-display font-medium text-ink">
                  Create study task
                </h2>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink cursor-pointer"
                  aria-label="Close create task dialog"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="task-title" className="block text-xs text-ink-2">
                    Task title (required)
                  </label>
                  <input
                    id="task-title"
                    name="taskTitle"
                    type="text"
                    required
                    aria-required="true"
                    placeholder={`Complete ${subjects[0]?.name || dept.shortCode} lab sheet`}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="task-subject" className="block text-xs text-ink-2">
                      Related subject
                    </label>
                    <select
                      id="task-subject"
                      name="subjectId"
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value)}
                      className="dusk-input"
                    >
                      <option value="">General (none)</option>
                      {subjects.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.code}: {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="task-priority" className="block text-xs text-ink-2">
                      Priority
                    </label>
                    <select
                      id="task-priority"
                      name="priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as TaskPriority)}
                      className="dusk-input"
                    >
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="task-due" className="block text-xs text-ink-2">
                      Due horizon
                    </label>
                    <input
                      id="task-due"
                      name="dueDate"
                      type="text"
                      placeholder="Today"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="dusk-input"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="task-pomodoros" className="block text-xs text-ink-2">
                      Estimated Pomodoros (25m)
                    </label>
                    <input
                      id="task-pomodoros"
                      name="pomodorosEstimated"
                      type="number"
                      min={1}
                      max={12}
                      value={pomodorosEstimated}
                      onChange={(e) => setPomodorosEstimated(Number(e.target.value))}
                      className="dusk-input num"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-rule">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="dusk-btn dusk-btn--app"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="dusk-btn dusk-btn--primary dusk-btn--app">
                    Save task
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
