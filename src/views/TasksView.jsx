import { useState, useMemo } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Plus,
  Trash2,
  Play,
  CheckCircle2,
  Circle,
  AlertCircle,
  Calendar
} from 'lucide-react';

export default function TasksView({ onOpenPomodoroForTask }) {
  const { tasks, addTask, deleteTask, toggleTaskStatus, subjects } = useRoutine();

  const [activeFilter, setActiveFilter] = useState('pending'); // pending, urgent, completed, all
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('Today');
  const [pomodorosEstimated, setPomodorosEstimated] = useState(2);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (activeFilter === 'pending') return task.status !== 'completed';
      if (activeFilter === 'completed') return task.status === 'completed';
      if (activeFilter === 'urgent') return task.priority === 'urgent' && task.status !== 'completed';
      return true;
    });
  }, [tasks, activeFilter]);

  const handleCreateTask = (e) => {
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
      {/* Header & Controls */}
      <div className="clean-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-main)]">
              Study Task Backlog
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Organize academic assignments, coding lab challenges, and study targets
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary"
          >
            <Plus size={14} />
            <span>Create New Task</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 border-t border-[var(--surface-border)] pt-3 overflow-x-auto">
          {[
            { id: 'pending', label: 'Pending Tasks' },
            { id: 'urgent', label: 'Urgent Priority' },
            { id: 'completed', label: 'Completed' },
            { id: 'all', label: 'All Tasks' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="clean-card p-12 text-center text-xs text-[var(--text-muted)]">
            No tasks found in this view. Click "Create New Task" to add one.
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isCompleted = task.status === 'completed';
            const subject = subjects.find((s) => s.id === task.subjectId);

            return (
              <div
                key={task.id}
                className={`clean-card p-3 sm:p-4 flex items-center justify-between gap-3 transition-all ${
                  isCompleted ? 'opacity-60 bg-[var(--surface-card)]' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    className="text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={18} className="text-emerald-400" />
                    ) : (
                      <Circle size={18} />
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-semibold ${isCompleted ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-main)]'}`}>
                        {task.title}
                      </span>

                      {subject && (
                        <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white/10 text-white border border-white/15">
                          {subject.code}
                        </span>
                      )}

                      {task.priority === 'urgent' && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1">
                          <AlertCircle size={10} /> Urgent
                        </span>
                      )}

                      <span className="text-[10px] text-[var(--text-subtle)] flex items-center gap-1">
                        <Calendar size={10} /> {task.dueDate}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!isCompleted && (
                    <button
                      onClick={() => onOpenPomodoroForTask(task)}
                      className="btn-secondary py-1.5 px-2.5 text-xs"
                      title="Launch focus timer for this task"
                    >
                      <Play size={12} fill="currentColor" />
                      <span className="hidden sm:inline">Focus</span>
                    </button>
                  )}

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 rounded text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Delete task"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="clean-card w-full max-w-md p-6 space-y-4 shadow-2xl bg-[var(--surface-card)]">
            <h3 className="text-base font-bold text-[var(--text-main)]">
              Create Study Task
            </h3>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Complete Java Inheritance Lab Task"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-minimal w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Related Subject
                  </label>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="input-minimal w-full"
                  >
                    <option value="">General / None</option>
                    {subjects.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.code} — {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="input-minimal w-full"
                  >
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Due Horizon
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Today / Tomorrow"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="input-minimal w-full"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Estimated Pomodoros (25m)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={pomodorosEstimated}
                    onChange={(e) => setPomodorosEstimated(e.target.value)}
                    className="input-minimal w-full font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--surface-border)]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
