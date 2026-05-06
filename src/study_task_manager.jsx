import { useState, useEffect, useRef } from "react";
import { Trash2, Plus, CheckCircle2, Clock, AlertCircle, ChevronDown, ChevronUp, FileText, Timer, X, Check, Play, Pause, RotateCcw } from "lucide-react";
import { db } from "./firebase";
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

export const SUBJECTS = {
  "Math 2": { color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", icon: "∫" },
  "Math 3": { color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: "∫" },
  "Chemistry": { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: "⚗️" },
  "Python Prog.": { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", icon: "🐍" },
  "Python Dev.": { color: "text-teal-400", bg: "bg-teal-500/10", border: "border-teal-500/20", icon: "🐍" },
  "Digital Elec.": { color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", icon: "⚡" },
  "Physics 2": { color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", icon: "🔬" },
  "Social Science": { color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/20", icon: "📚" },
  "IT Support": { color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20", icon: "💻" },
};

const statusThemes = {
  "Pending": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "In Progress": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Completed": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

// ─── Pomodoro Timer Component ────────────────────────────────────────────────
function PomodoroModal({ task, onClose, onAddTime }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            if (!isBreak) {
              onAddTime(task.id, task.timeSpent, 25);
              setSessions(s => s + 1);
              setIsBreak(true);
              setSeconds(5 * 60);
            } else {
              setIsBreak(false);
              setSeconds(25 * 60);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isBreak]);

  const reset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsBreak(false);
    setSeconds(25 * 60);
  };

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const progress = isBreak ? 1 - seconds / (5 * 60) : 1 - seconds / (25 * 60);
  const circumference = 2 * Math.PI * 54;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-white/10 rounded-[32px] p-10 w-full max-w-sm shadow-2xl text-center relative">
        <button onClick={onClose} className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className={`text-xs font-black uppercase tracking-widest mb-2 ${isBreak ? "text-emerald-400" : "text-indigo-400"}`}>
          {isBreak ? "☕ Break Time" : "🎯 Focus Mode"}
        </div>
        <h3 className="text-white font-bold text-sm mb-8 truncate opacity-70">{task.title}</h3>

        {/* SVG Ring */}
        <div className="flex items-center justify-center mb-8">
          <svg width="128" height="128" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="54" fill="none" stroke="#27272a" strokeWidth="8" />
            <circle
              cx="64" cy="64" r="54" fill="none"
              stroke={isBreak ? "#34d399" : "#6366f1"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              transform="rotate(-90 64 64)"
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
            <text x="64" y="68" textAnchor="middle" fill="white" fontSize="26" fontWeight="800" fontFamily="monospace">
              {mins}:{secs}
            </text>
          </svg>
        </div>

        <p className="text-zinc-500 text-xs mb-6 font-medium">{sessions} session{sessions !== 1 ? "s" : ""} completed today</p>

        <div className="flex justify-center gap-4">
          <button onClick={reset} className="p-3 rounded-2xl bg-zinc-800 text-zinc-400 hover:text-white border border-white/5 transition-all">
            <RotateCcw size={18} />
          </button>
          <button
            onClick={() => setIsRunning(r => !r)}
            className={`px-8 py-3 rounded-2xl font-black text-sm transition-all shadow-lg flex items-center gap-2 ${
              isRunning
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : "bg-indigo-500 text-white shadow-indigo-500/20"
            }`}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning ? "Pause" : "Start"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Task Card Component ─────────────────────────────────────────────────────
function TaskCard({ task, user, onToggleStatus, onDelete, onAddTime }) {
  const [expanded, setExpanded] = useState(false);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [newSubTask, setNewSubTask] = useState("");
  const [noteText, setNoteText] = useState(task.notes || "");
  const theme = SUBJECTS[task.subject] || { color: "text-zinc-400", bg: "bg-zinc-500/10", border: "border-zinc-500/20", icon: "📌" };
  const statusTheme = statusThemes[task.status] || statusThemes["Pending"];

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed";
  const subTasks = task.subTasks || [];
  const subDone = subTasks.filter(s => s.done).length;

  const saveNote = async () => {
    if (!user) return;
    await updateDoc(doc(db, "users", user.uid, "tasks", task.id), { notes: noteText });
  };

  const addSubTask = async () => {
    if (!newSubTask.trim() || !user) return;
    const updated = [...subTasks, { id: Date.now(), text: newSubTask, done: false }];
    await updateDoc(doc(db, "users", user.uid, "tasks", task.id), { subTasks: updated });
    setNewSubTask("");
  };

  const toggleSubTask = async (subId) => {
    if (!user) return;
    const updated = subTasks.map(s => s.id === subId ? { ...s, done: !s.done } : s);
    await updateDoc(doc(db, "users", user.uid, "tasks", task.id), { subTasks: updated });
  };

  const deleteSubTask = async (subId) => {
    if (!user) return;
    const updated = subTasks.filter(s => s.id !== subId);
    await updateDoc(doc(db, "users", user.uid, "tasks", task.id), { subTasks: updated });
  };

  return (
    <>
      {showPomodoro && (
        <PomodoroModal
          task={task}
          onClose={() => setShowPomodoro(false)}
          onAddTime={onAddTime}
        />
      )}
      <div className={`group rounded-3xl border backdrop-blur-sm transition-all duration-300 overflow-hidden ${
        isOverdue ? "bg-rose-950/20 border-rose-500/20" : "bg-zinc-900/40 border-white/5 hover:bg-zinc-900/60"
      }`}>
        {/* Card Header */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${theme.bg} ${theme.color} ${theme.border} border`}>
                  {theme.icon} {task.subject}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusTheme}`}>
                  {task.status}
                </span>
                {isOverdue && (
                  <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border bg-rose-500/10 text-rose-400 border-rose-500/20">
                    ⚠ Overdue
                  </span>
                )}
              </div>
              <h4 className={`text-base font-bold text-white tracking-tight leading-snug ${task.status === "Completed" ? "line-through opacity-40" : ""}`}>
                {task.title}
              </h4>
              {task.dueDate && (
                <p className={`text-xs font-medium ${isOverdue ? "text-rose-400" : "text-zinc-500"}`}>
                  📅 Due: {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              )}
            </div>
            <button onClick={() => onDelete(task.id)} className="p-2 text-zinc-600 hover:text-rose-500 transition-colors ml-2 flex-shrink-0">
              <Trash2 size={16} />
            </button>
          </div>

          {/* Sub-task Progress Bar */}
          {subTasks.length > 0 && (
            <div className="mb-4">
              <div className="flex justify-between text-[10px] font-bold text-zinc-500 mb-1.5">
                <span>Sub-tasks</span>
                <span>{subDone}/{subTasks.length}</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${subTasks.length > 0 ? (subDone / subTasks.length) * 100 : 0}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-zinc-500">
              <Clock size={13} />
              <span className="text-xs font-bold">{task.timeSpent || 0}m</span>
              {task.notes && <FileText size={13} className="text-indigo-400 ml-1" title="Has notes" />}
            </div>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setExpanded(e => !e)}
                className="p-2 rounded-xl bg-zinc-800/50 text-zinc-400 hover:text-white transition-all border border-white/5"
                title="Expand"
              >
                {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              <button
                onClick={() => setShowPomodoro(true)}
                className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-all border border-indigo-500/20"
                title="Pomodoro Timer"
              >
                <Timer size={15} />
              </button>
              <button
                onClick={() => onAddTime(task.id, task.timeSpent, 15)}
                className="p-2 rounded-xl bg-zinc-800/50 text-zinc-400 hover:text-white transition-all border border-white/5"
                title="+15 min"
              >
                <Plus size={15} strokeWidth={3} />
              </button>
              <button
                onClick={() => onToggleStatus(task.id, task.status)}
                className={`p-2 rounded-xl transition-all border ${
                  task.status === "Completed"
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20"
                }`}
                title="Toggle Status"
              >
                <CheckCircle2 size={15} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Section: Sub-tasks + Notes */}
        {expanded && (
          <div className="border-t border-white/5 p-6 space-y-6 bg-zinc-950/30">
            {/* Sub-tasks */}
            <div>
              <h5 className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-3">Sub-tasks / Checklist</h5>
              <div className="space-y-2 mb-3">
                {subTasks.map(sub => (
                  <div key={sub.id} className="flex items-center gap-3 group/sub">
                    <button
                      onClick={() => toggleSubTask(sub.id)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        sub.done ? "bg-emerald-500 border-emerald-500" : "border-zinc-600 hover:border-indigo-400"
                      }`}
                    >
                      {sub.done && <Check size={11} className="text-white" strokeWidth={3} />}
                    </button>
                    <span className={`flex-1 text-sm font-medium ${sub.done ? "line-through text-zinc-600" : "text-zinc-300"}`}>
                      {sub.text}
                    </span>
                    <button
                      onClick={() => deleteSubTask(sub.id)}
                      className="opacity-0 group-hover/sub:opacity-100 text-zinc-600 hover:text-rose-400 transition-all"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newSubTask}
                  onChange={e => setNewSubTask(e.target.value)}
                  onKeyPress={e => e.key === "Enter" && addSubTask()}
                  placeholder="Add a sub-task..."
                  className="flex-1 px-4 py-2 rounded-xl bg-zinc-800/60 border border-zinc-700/50 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                />
                <button
                  onClick={addSubTask}
                  className="px-4 py-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/30 transition-all text-sm font-bold"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Notes */}
            <div>
              <h5 className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-3">📝 Notes</h5>
              <textarea
                value={noteText}
                onChange={e => setNoteText(e.target.value)}
                onBlur={saveNote}
                placeholder="Write your notes here... (auto-saved)"
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-zinc-800/60 border border-zinc-700/50 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none leading-relaxed"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Main TaskView Component ─────────────────────────────────────────────────
export function TaskView({ user }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("Math 2");
  const [selectedPriority, setSelectedPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users", user.uid, "tasks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, snapshot => {
      setTasks(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsubscribe();
  }, [user]);

  const addTask = async () => {
    if (!newTask.trim() || !user) return;
    await addDoc(collection(db, "users", user.uid, "tasks"), {
      title: newTask,
      subject: selectedSubject,
      priority: selectedPriority,
      status: "Pending",
      timeSpent: 0,
      dueDate: dueDate || null,
      notes: "",
      subTasks: [],
      createdAt: serverTimestamp()
    });
    setNewTask("");
    setDueDate("");
  };

  const toggleStatus = async (id, currentStatus) => {
    if (!user) return;
    const nextStatus = currentStatus === "Pending" ? "In Progress" : currentStatus === "In Progress" ? "Completed" : "Pending";
    await updateDoc(doc(db, "users", user.uid, "tasks", id), { status: nextStatus });
  };

  const addTime = async (id, currentTime, minutes = 15) => {
    if (!user) return;
    await updateDoc(doc(db, "users", user.uid, "tasks", id), { timeSpent: (currentTime || 0) + minutes });
  };

  const deleteTask = async (id) => {
    if (!user) return;
    await deleteDoc(doc(db, "users", user.uid, "tasks", id));
  };

  const filteredTasks = tasks.filter(task =>
    filter === "all" ? true : filter === "overdue"
      ? task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed"
      : task.status === filter
  );

  return (
    <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Create Task Card */}
      <div className="p-8 lg:p-10 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-6 bg-indigo-500 rounded-full" />
          <h3 className="text-xl font-black text-white">Create New Task</h3>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyPress={e => e.key === "Enter" && addTask()}
            placeholder="What do you want to study today?"
            className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-base font-medium"
          />

          <div className="flex flex-wrap gap-3">
            <select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              className="px-5 py-3 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer hover:bg-zinc-800 transition-all appearance-none min-w-[160px]"
            >
              {Object.keys(SUBJECTS).map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>

            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="px-5 py-3 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer hover:bg-zinc-800 transition-all appearance-none min-w-[140px]"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low Priority</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="px-5 py-3 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer hover:bg-zinc-800 transition-all"
              title="Due Date (optional)"
            />

            <button
              onClick={addTask}
              className="px-8 py-3 rounded-2xl bg-indigo-500 text-white font-black text-sm hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              <Plus size={18} strokeWidth={3} /> Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 border-b border-white/5 pb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mr-2">Filter:</span>
        {[
          { key: "all", label: "All Tasks" },
          { key: "Pending", label: "Pending" },
          { key: "In Progress", label: "In Progress" },
          { key: "Completed", label: "Completed" },
          { key: "overdue", label: "⚠ Overdue" },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
              filter === f.key
                ? f.key === "overdue" ? "bg-rose-500/10 border-rose-500/50 text-rose-400" : "bg-indigo-500/10 border-indigo-500/50 text-indigo-400"
                : "border-white/5 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-zinc-600 font-medium">{filteredTasks.length} tasks</span>
      </div>

      {/* Task Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
        {filteredTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            user={user}
            onToggleStatus={toggleStatus}
            onDelete={deleteTask}
            onAddTime={addTime}
          />
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center mb-6">
            <AlertCircle className="text-zinc-700" size={32} />
          </div>
          <h4 className="text-white font-bold mb-2">No tasks found</h4>
          <p className="text-zinc-500 text-sm">Add a new task or change your filters.</p>
        </div>
      )}
    </div>
  );
}
