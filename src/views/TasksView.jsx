import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  CheckSquare,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Filter,
  Calendar,
  X,
  Save,
  Timer
} from 'lucide-react';

export default function TasksView({ onOpenPomodoroForTask }) {
  const { tasks, addTask, updateTask, deleteTask, subjects } = useRoutine();

  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'Pending', 'In Progress', 'Completed'
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    subjectId: '',
    priority: 'Medium',
    dueDate: '',
    notes: ''
  });

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      subjectId: subjects[0]?.id || '',
      priority: 'Medium',
      dueDate: '',
      notes: ''
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const selectedSub = subjects.find(s => s.id === formData.subjectId);
    addTask({
      ...formData,
      subjectName: selectedSub ? selectedSub.name : 'General'
    });

    setIsAddModalOpen(false);
  };

  // Filter tasks
  const filteredTasks = tasks.filter(t => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesSubject = subjectFilter === 'all' || t.subjectId === subjectFilter;
    return matchesStatus && matchesSubject;
  });

  return (
    <div className="space-y-6 pb-20 lg:pb-6 fade-in">
      {/* ─── Header & Action Button ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <CheckSquare size={28} className="text-indigo-500" />
            Study Tasks & Focus
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Manage semester assignments, lab work, and link them to Pomodoro focus sessions
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary text-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* ─── Filter Pills Bar ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-3xl glass-panel">
        {/* Status filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {['all', 'Pending', 'In Progress', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
              }`}
            >
              {st === 'all' ? `All Tasks (${tasks.length})` : `${st} (${tasks.filter(t => t.status === st).length})`}
            </button>
          ))}
        </div>

        {/* Subject filter */}
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="text-xs py-1.5 px-3"
          >
            <option value="all">All Subjects</option>
            {subjects.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ─── Task Cards Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTasks.map((task) => {
          const subject = subjects.find(s => s.id === task.subjectId);
          const isDone = task.status === 'Completed';

          return (
            <div
              key={task.id}
              className={`p-5 rounded-3xl glass-panel relative overflow-hidden flex flex-col justify-between transition-all ${
                isDone ? 'opacity-65 hover:opacity-100' : 'hover:scale-[1.01]'
              }`}
            >
              <div>
                {/* Header row: Subject Tag & Priority & Due Date */}
                <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                  <div className="flex items-center gap-2">
                    {subject ? (
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1"
                        style={{
                          backgroundColor: `${subject.color}18`,
                          color: subject.color
                        }}
                      >
                        <span>{subject.icon || '📚'}</span>
                        <span>{subject.code || subject.name}</span>
                      </span>
                    ) : (
                      <span className="glass-pill text-slate-500">General</span>
                    )}

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        task.priority === 'High'
                          ? 'bg-rose-500/15 text-rose-500 border border-rose-500/20'
                          : task.priority === 'Medium'
                          ? 'bg-amber-500/15 text-amber-500 border border-amber-500/20'
                          : 'bg-blue-500/15 text-blue-500 border border-blue-500/20'
                      }`}
                    >
                      {task.priority} Priority
                    </span>
                  </div>

                  {task.dueDate && (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Calendar size={12} /> {task.dueDate}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className={`text-lg font-bold text-slate-900 dark:text-white tracking-tight ${
                    isDone ? 'line-through text-slate-400' : ''
                  }`}
                >
                  {task.title}
                </h3>

                {/* Notes if any */}
                {task.notes && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {task.notes}
                  </p>
                )}
              </div>

              {/* Bottom Actions Row */}
              <div className="mt-4 pt-3 border-t border-slate-200/50 dark:border-white/10 flex items-center justify-between gap-2">
                {/* Status Toggle & Pomodoro Launcher */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateTask(task.id, {
                        status: isDone ? 'Pending' : 'Completed'
                      })
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isDone
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-500/15 hover:text-emerald-500'
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    <span>{task.status}</span>
                  </button>

                  {/* Pomodoro Focus Button */}
                  {!isDone && (
                    <button
                      onClick={() => onOpenPomodoroForTask?.(task)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold transition-all cursor-pointer"
                      title="Launch Pomodoro Focus for this task"
                    >
                      <Timer size={14} />
                      <span>Focus ({task.timeSpent || 0}m)</span>
                    </button>
                  )}
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => {
                    if (window.confirm(`Delete task "${task.title}"?`)) {
                      deleteTask(task.id);
                    }
                  }}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
                  title="Delete Task"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div className="col-span-full p-12 text-center rounded-3xl glass-panel">
            <CheckSquare size={40} className="mx-auto text-slate-400 mb-2" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">No Tasks Match Filter</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Add a new task or adjust your status filters.
            </p>
          </div>
        )}
      </div>

      {/* ─── Add Task Modal ─── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-md p-6 md:p-8 rounded-3xl glass-panel bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Add Study Task
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Organize your study backlog and prepare for exams
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Task Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Complete Math 2 Fourier series questions"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={formData.subjectId}
                    onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
                    className="w-full text-xs"
                  >
                    <option value="">General</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full text-xs"
                  >
                    <option value="High">High Priority 🔥</option>
                    <option value="Medium">Medium Priority ⚡</option>
                    <option value="Low">Low Priority 🌿</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Due Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Notes or Reference Links
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Chapter 4 problem 5-12, formula sheet on page 98"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn-secondary text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs cursor-pointer"
                >
                  <Save size={16} /> Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
