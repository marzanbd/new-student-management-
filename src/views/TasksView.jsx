import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { useRoutine } from '../context/useRoutine';
import {
  Plus,
  Trash2,
  Play,
  CheckCircle2,
  Circle,
  AlertCircle,
  Calendar,
  GripVertical,
  LayoutList,
  Columns3,
  Clock,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Search,
  Flame,
  CheckCheck,
  Timer,
  Tag,
  SlidersHorizontal,
  X
} from 'lucide-react';

export default function TasksView({ onOpenPomodoroForTask }) {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskStatus, subjects, reorderTasks } = useRoutine();

  const [viewMode, setViewMode] = useState('list'); // 'list' or 'kanban'
  const [activeFilter, setActiveFilter] = useState('all'); // all, active, in_progress, urgent, completed
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New task form state
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('Today');
  const [pomodorosEstimated, setPomodorosEstimated] = useState(2);

  // Computed Metrics
  const metrics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const active = tasks.filter((t) => t.status !== 'completed').length;
    const urgent = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'completed').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const totalEstPomodoros = tasks.reduce((sum, t) => sum + (t.status !== 'completed' ? (Number(t.pomodorosEstimated) || 2) : 0), 0);
    const estFocusHours = (totalEstPomodoros * 25 / 60).toFixed(1);
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      active,
      urgent,
      inProgress,
      estFocusHours,
      completionRate
    };
  }, [tasks]);

  // Filtered Tasks for List View
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = task.title?.toLowerCase().includes(q);
        const sub = subjects.find((s) => s.id === task.subjectId);
        const matchSubject = sub && (sub.name?.toLowerCase().includes(q) || sub.code?.toLowerCase().includes(q));
        if (!matchTitle && !matchSubject) return false;
      }

      if (activeFilter === 'active') return task.status !== 'completed';
      if (activeFilter === 'in_progress') return task.status === 'in_progress';
      if (activeFilter === 'completed') return task.status === 'completed';
      if (activeFilter === 'urgent') return task.priority === 'urgent' && task.status !== 'completed';
      return true;
    });
  }, [tasks, activeFilter, searchQuery, subjects]);

  // Tasks by Kanban Column
  const kanbanColumns = useMemo(() => {
    const filterBySearch = (list) => {
      if (!searchQuery.trim()) return list;
      const q = searchQuery.toLowerCase().trim();
      return list.filter((task) => {
        const matchTitle = task.title?.toLowerCase().includes(q);
        const sub = subjects.find((s) => s.id === task.subjectId);
        const matchSub = sub && (sub.name?.toLowerCase().includes(q) || sub.code?.toLowerCase().includes(q));
        return matchTitle || matchSub;
      });
    };

    return {
      todo: filterBySearch(tasks.filter((t) => !t.status || t.status === 'pending')),
      in_progress: filterBySearch(tasks.filter((t) => t.status === 'in_progress')),
      completed: filterBySearch(tasks.filter((t) => t.status === 'completed'))
    };
  }, [tasks, searchQuery, subjects]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#10b981', '#38bdf8', '#a855f7']
      });
    } catch {}
  };

  const handleToggleComplete = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    const willComplete = task && task.status !== 'completed';
    toggleTaskStatus(taskId);
    if (willComplete) triggerConfetti();
  };

  const handleSetStatus = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
    if (newStatus === 'completed') triggerConfetti();
  };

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

  const getPriorityBadge = (p) => {
    switch (p) {
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            Urgent
          </span>
        );
      case 'high':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            High
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Medium
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-500/10 text-[var(--text-muted)] border border-slate-500/20">
            Low
          </span>
        );
    }
  };


  return (
    <div className="space-y-6">
      {/* Top Metric Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="clean-card p-4 flex items-center justify-between border-l-4 border-l-blue-500">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Active Backlog</p>
            <p className="text-2xl font-bold font-mono text-[var(--text-main)] mt-0.5">{metrics.active}</p>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{metrics.inProgress} in active sprint</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <LayoutList size={20} />
          </div>
        </div>

        <div className="clean-card p-4 flex items-center justify-between border-l-4 border-l-rose-500">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Urgent Tasks</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-2xl font-bold font-mono text-rose-400">{metrics.urgent}</span>
              {metrics.urgent > 0 && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-500/20 text-rose-400 animate-pulse">
                  ATTENTION
                </span>
              )}
            </div>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5">Requires immediate focus</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
            <Flame size={20} />
          </div>
        </div>

        <div className="clean-card p-4 flex items-center justify-between border-l-4 border-l-amber-500">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Est. Focus Work</p>
            <p className="text-2xl font-bold font-mono text-[var(--text-main)] mt-0.5">{metrics.estFocusHours} <span className="text-xs font-sans text-[var(--text-muted)]">hrs</span></p>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5">25m pomodoro blocks</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <Timer size={20} />
          </div>
        </div>

        <div className="clean-card p-4 border-l-4 border-l-emerald-500 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Completion Rate</p>
              <p className="text-2xl font-bold font-mono text-emerald-400 mt-0.5">{metrics.completionRate}%</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <CheckCheck size={20} />
            </div>
          </div>
          <div className="w-full bg-[var(--surface-border)] h-1.5 rounded-full overflow-hidden mt-2">
            <motion.div
              className="bg-emerald-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${metrics.completionRate}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
      {/* Header & Controls */}
      <div className="clean-card p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={15} />
            <input
              type="text"
              placeholder="Search tasks by title or subject code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[var(--surface-card)] text-[var(--text-main)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title="Animated Reorder List View"
              >
                <LayoutList size={14} />
                <span className="hidden sm:inline">Fluid List</span>
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'kanban'
                    ? 'bg-[var(--surface-card)] text-[var(--text-main)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title="3-Column Kanban Board"
              >
                <Columns3 size={14} />
                <span className="hidden sm:inline">Kanban Board</span>
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary py-2 px-4 shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={15} />
              <span className="text-xs font-bold">New Task</span>
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        {viewMode === 'list' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-t border-[var(--surface-border)] pt-3">
            <span className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center gap-1 mr-1">
              <SlidersHorizontal size={12} /> Filter:
            </span>
            {[
              { id: 'all', label: 'All Tasks', count: tasks.length },
              { id: 'active', label: 'To Do', count: metrics.active - metrics.inProgress },
              { id: 'in_progress', label: 'In Progress', count: metrics.inProgress },
              { id: 'urgent', label: 'Urgent 🔥', count: metrics.urgent },
              { id: 'completed', label: 'Done ✓', count: metrics.completed }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-xs'
                    : 'bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--surface-border)]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    activeFilter === tab.id
                      ? 'bg-black/20 text-current'
                      : 'bg-[var(--surface-border)] text-[var(--text-muted)]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>


      {/* ================================================================ */}
      {/* MODE 1: FLUID ANIMATED REORDER LIST (FRAMER MOTION REORDER.GROUP) */}
      {/* ================================================================ */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="clean-card p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="font-bold text-[var(--text-main)]">No tasks found</h3>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                {searchQuery
                  ? 'No tasks match your search keywords.'
                  : 'All caught up! Add a new academic assignment, lab report, or study goal to stay ahead.'}
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-secondary text-xs px-4 py-2 mt-2"
              >
                Create Task
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)] px-3">
                <span className="flex items-center gap-1">
                  <GripVertical size={13} />
                  <span>Drag tasks to reorder priority • Spring animated</span>
                </span>
                <span>{filteredTasks.length} tasks</span>
              </div>

              <Reorder.Group
                axis="y"
                values={tasks}
                onReorder={reorderTasks}
                className="space-y-2.5"
              >
                <AnimatePresence initial={false}>
                  {filteredTasks.map((task) => {
                    const sub = subjects.find((s) => s.id === task.subjectId);
                    const isDone = task.status === 'completed';
                    const isInProgress = task.status === 'in_progress';

                    return (
                      <Reorder.Item
                        key={task.id}
                        value={task}
                        whileDrag={{
                          scale: 1.02,
                          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)',
                          zIndex: 50
                        }}
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                        className={`group clean-card p-3.5 sm:p-4 transition-colors relative select-none ${
                          isDone
                            ? 'opacity-65 bg-[var(--bg-base)]'
                            : isInProgress
                            ? 'border-amber-500/40 bg-amber-500/[0.02]'
                            : 'hover:border-[var(--text-muted)]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className="cursor-grab active:cursor-grabbing text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors p-1"
                              title="Drag to reposition task"
                            >
                              <GripVertical size={16} />
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleComplete(task.id)}
                              className="text-[var(--text-muted)] hover:text-emerald-500 transition-colors cursor-pointer shrink-0"
                            >
                              {isDone ? (
                                <CheckCircle2 size={20} className="text-emerald-500 fill-emerald-500/20" />
                              ) : (
                                <Circle size={20} className="hover:scale-110 transition-transform" />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className={`text-xs sm:text-sm font-bold tracking-tight text-[var(--text-main)] ${
                                    isDone ? 'line-through text-[var(--text-muted)]' : ''
                                  }`}
                                >
                                  {task.title}
                                </span>
                                {getPriorityBadge(task.priority)}
                              </div>

                              <div className="flex items-center gap-2.5 mt-1.5 flex-wrap text-[11px] text-[var(--text-muted)]">
                                {sub && (
                                  <span
                                    className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md"
                                    style={{
                                      backgroundColor: `${sub.color}15`,
                                      color: sub.color,
                                      border: `1px solid ${sub.color}30`
                                    }}
                                  >
                                    <Tag size={10} />
                                    <span>{sub.code}</span>
                                  </span>
                                )}

                                <span className="inline-flex items-center gap-1">
                                  <Calendar size={11} />
                                  <span>{task.dueDate || 'Today'}</span>
                                </span>

                                <span className="inline-flex items-center gap-1 font-mono">
                                  <Clock size={11} />
                                  <span>{task.pomodorosEstimated || 2} blocks ({(task.pomodorosEstimated || 2) * 25}m)</span>
                                </span>

                                {isInProgress && (
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-400">
                                    IN PROGRESS
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {!isDone && onOpenPomodoroForTask && (
                              <button
                                type="button"
                                onClick={() => onOpenPomodoroForTask(task)}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all cursor-pointer shadow-xs"
                                title="Start Pomodoro Focus Session for this task"
                              >
                                <Play size={12} fill="currentColor" />
                                <span className="hidden sm:inline">Focus</span>
                              </button>
                            )}

                            {!isDone && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleSetStatus(
                                    task.id,
                                    isInProgress ? 'completed' : 'in_progress'
                                  )
                                }
                                className={`px-2 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                                  isInProgress
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                                    : 'bg-[var(--bg-base)] border-[var(--surface-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                                }`}
                                title={isInProgress ? 'Mark Complete' : 'Move to In Progress'}
                              >
                                {isInProgress ? 'Complete ✓' : 'Start ➔'}
                              </button>
                            )}

                            {isDone && (
                              <button
                                type="button"
                                onClick={() => handleSetStatus(task.id, 'pending')}
                                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-blue-400 hover:bg-blue-500/10 transition-colors cursor-pointer"
                                title="Reopen task"
                              >
                                <RotateCcw size={14} />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => deleteTask(task.id)}
                              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                              title="Delete task"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </Reorder.Item>
                    );
                  })}
                </AnimatePresence>
              </Reorder.Group>
            </div>
          )}
        </div>
      )}
      {/* ================================================================ */}
      {/* MODE 2: KANBAN STUDIO (3 INTERACTIVE COLUMNS)                    */}
      {/* ================================================================ */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'todo', title: 'To Do', accent: 'border-t-blue-500', badge: 'bg-blue-500/10 text-blue-400', items: kanbanColumns.todo, dot: 'bg-blue-500' },
            { id: 'in_progress', title: 'In Progress', accent: 'border-t-amber-500', badge: 'bg-amber-500/10 text-amber-400', items: kanbanColumns.in_progress, dot: 'bg-amber-500 animate-pulse' },
            { id: 'completed', title: 'Completed', accent: 'border-t-emerald-500', badge: 'bg-emerald-500/10 text-emerald-400', items: kanbanColumns.completed, dot: 'bg-emerald-500' }
          ].map((col) => {
            return (
              <div key={col.id} className={`clean-card p-4 flex flex-col space-y-3 bg-[var(--bg-base)]/40 border-t-4 ${col.accent} min-h-[420px]`}>
                <div className="flex items-center justify-between pb-2 border-b border-[var(--surface-border)]">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${col.dot}`} />
                    <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--text-main)]">{col.title}</h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full font-mono text-xs font-bold ${col.badge}`}>{col.items.length}</span>
                </div>

                <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[560px] pr-0.5">
                  {col.items.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[var(--text-muted)] border border-dashed border-[var(--surface-border)] rounded-xl">No tasks in {col.title.toLowerCase()}</div>
                  ) : (
                    col.items.map((task) => {
                      const sub = subjects.find((s) => s.id === task.subjectId);
                      return (
                        <div key={task.id} className={`clean-card p-3 space-y-2.5 transition-all bg-[var(--surface-card)] ${col.id === 'completed' ? 'opacity-75 hover:opacity-100' : col.id === 'in_progress' ? 'border-amber-500/30 hover:border-amber-500' : 'hover:border-blue-500/50'}`}>
                          <div className="flex items-start justify-between gap-2">
                            <span className={`text-xs font-bold text-[var(--text-main)] line-clamp-2 ${col.id === 'completed' ? 'line-through text-[var(--text-muted)]' : ''}`}>{task.title}</span>
                            {getPriorityBadge(task.priority)}
                          </div>
                          {sub && (
                            <div className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded text-[10px]" style={{ backgroundColor: `${sub.color}15`, color: sub.color, border: `1px solid ${sub.color}30` }}>
                              <Tag size={9} /><span>{sub.code}</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between pt-2 border-t border-[var(--surface-border)] text-[10px] text-[var(--text-muted)]">
                            {col.id === 'todo' && (
                              <>
                                <span className="flex items-center gap-1 font-mono"><Clock size={10} /><span>{task.pomodorosEstimated || 2} blocks</span></span>
                                <div className="flex items-center gap-1">
                                  {onOpenPomodoroForTask && <button onClick={() => onOpenPomodoroForTask(task)} className="p-1 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 cursor-pointer" title="Focus"><Play size={11} fill="currentColor" /></button>}
                                  <button onClick={() => handleSetStatus(task.id, 'in_progress')} className="px-2 py-0.5 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-bold flex items-center gap-0.5 cursor-pointer" title="Start"><span>Start</span><ArrowRight size={10} /></button>
                                </div>
                              </>
                            )}
                            {col.id === 'in_progress' && (
                              <>
                                <button onClick={() => handleSetStatus(task.id, 'pending')} className="text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-0.5 cursor-pointer" title="Back to Backlog"><ArrowLeft size={10} /><span>Back</span></button>
                                <div className="flex items-center gap-1.5">
                                  {onOpenPomodoroForTask && <button onClick={() => onOpenPomodoroForTask(task)} className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-bold flex items-center gap-1 cursor-pointer" title="Focus"><Play size={10} fill="currentColor" /><span>Focus</span></button>}
                                  <button onClick={() => handleSetStatus(task.id, 'completed')} className="px-2 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black font-bold flex items-center gap-0.5 shadow-xs cursor-pointer" title="Complete"><span>Done ✓</span></button>
                                </div>
                              </>
                            )}
                            {col.id === 'completed' && (
                              <>
                                <button onClick={() => handleSetStatus(task.id, 'pending')} className="text-[var(--text-muted)] hover:text-blue-400 flex items-center gap-1 cursor-pointer" title="Reopen"><RotateCcw size={11} /><span>Reopen</span></button>
                                <button onClick={() => deleteTask(task.id)} className="text-[var(--text-muted)] hover:text-rose-400 p-1 cursor-pointer" title="Delete"><Trash2 size={12} /></button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                {col.id === 'todo' && (
                  <button onClick={() => setIsModalOpen(true)} className="w-full py-2 rounded-xl border border-dashed border-[var(--surface-border)] hover:border-[var(--text-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                    <Plus size={13} /><span>Add Task</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ================================================================ */}
      {/* MODAL: CREATE TASK                                               */}
      {/* ================================================================ */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="clean-card w-full max-w-lg p-6 space-y-5 bg-[var(--surface-card)] border border-[var(--surface-border)] shadow-2xl rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <Plus size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[var(--text-main)]">
                      Create Academic Task
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Track assignments, lab experiments, or exam revision
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-base)] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                    Task Title / Assignment Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Complete Data Structure Linked List Lab Task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs sm:text-sm text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                      Subject
                    </label>
                    <select
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] transition-all cursor-pointer"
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
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                      Priority Level
                    </label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] transition-all cursor-pointer"
                    >
                      <option value="urgent">🔥 Urgent (Top Priority)</option>
                      <option value="high">⚡ High</option>
                      <option value="medium">📘 Medium</option>
                      <option value="low">🌱 Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                      Due Horizon
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Today, Tomorrow, Saturday"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                      Est. Pomodoros (25m blocks)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={pomodorosEstimated}
                      onChange={(e) => setPomodorosEstimated(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)] text-xs text-[var(--text-main)] font-mono focus:outline-none focus:border-[var(--accent-primary)] transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[var(--surface-border)]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-secondary px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-5 py-2 text-xs font-bold shadow-md cursor-pointer"
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
