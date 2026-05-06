import { useState, useEffect } from "react";
import { Trash2, Plus, CheckCircle2, Clock, AlertCircle } from "lucide-react";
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

export function TaskView({ user }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("Math 2");
  const [selectedPriority, setSelectedPriority] = useState("Medium");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "tasks"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(taskList);
    });

    return () => unsubscribe();
  }, [user]);

  const addTask = async () => {
    if (!newTask.trim() || !user) return;
    
    try {
      await addDoc(collection(db, "users", user.uid, "tasks"), {
        title: newTask,
        subject: selectedSubject,
        priority: selectedPriority,
        status: "Pending",
        timeSpent: 0,
        createdAt: serverTimestamp()
      });
      setNewTask("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    if (!user) return;
    const nextStatus = currentStatus === "Pending" ? "In Progress" : currentStatus === "In Progress" ? "Completed" : "Pending";
    
    try {
      await updateDoc(doc(db, "users", user.uid, "tasks", id), {
        status: nextStatus
      });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const addTime = async (id, currentTime) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, "users", user.uid, "tasks", id), {
        timeSpent: (currentTime || 0) + 15
      });
    } catch (error) {
      console.error("Error adding time:", error);
    }
  };

  const deleteTask = async (id) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, "users", user.uid, "tasks", id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const filteredTasks = tasks.filter(task => filter === "all" || task.status === filter);

  return (
    <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Create Task Card */}
      <div className="p-8 lg:p-10 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-6 bg-indigo-500 rounded-full" />
          <h3 className="text-xl font-black text-white">Create New Task</h3>
        </div>

        <div className="flex flex-col xl:flex-row gap-4">
          <div className="flex-1 group">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
              placeholder="What do you want to study today?"
              className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-base font-medium"
            />
          </div>
          
          <div className="flex flex-wrap md:flex-nowrap gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer hover:bg-zinc-800 transition-all appearance-none min-w-[160px]"
            >
              {Object.keys(SUBJECTS).map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer hover:bg-zinc-800 transition-all appearance-none min-w-[140px]"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low Priority</option>
            </select>

            <button
              onClick={addTask}
              className="px-8 py-4 rounded-2xl bg-indigo-500 text-white font-black text-sm hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              <Plus size={18} strokeWidth={3} /> Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Task Filters */}
      <div className="flex flex-wrap items-center gap-4 border-b border-white/5 pb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mr-2">Filter Status:</span>
        {["all", "Pending", "In Progress", "Completed"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
              filter === f 
                ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-400" 
                : "border-white/5 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
            }`}
          >
            {f === "all" ? "All Tasks" : f}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
        {filteredTasks.map(task => {
          const theme = SUBJECTS[task.subject];
          const statusTheme = statusThemes[task.status];
          
          return (
            <div
              key={task.id}
              className="group p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm hover:bg-zinc-900/60 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${theme.bg} ${theme.color} ${theme.border} border`}>
                      {theme.icon} {task.subject}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusTheme}`}>
                      {task.status}
                    </span>
                  </div>
                  <h4 className={`text-base font-bold text-white tracking-tight leading-snug ${task.status === "Completed" ? "line-through opacity-40" : ""}`}>
                    {task.title}
                  </h4>
                </div>
                <button onClick={() => deleteTask(task.id)} className="p-2 text-zinc-600 hover:text-rose-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 text-zinc-500">
                  <Clock size={14} />
                  <span className="text-xs font-bold">{task.timeSpent || 0}m focused</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => addTime(task.id, task.timeSpent)}
                    className="p-2 rounded-xl bg-zinc-800/50 text-zinc-400 hover:text-white transition-all border border-white/5"
                  >
                    <Plus size={16} strokeWidth={3} />
                  </button>
                  <button 
                    onClick={() => toggleStatus(task.id, task.status)}
                    className={`p-2 rounded-xl transition-all border ${task.status === "Completed" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20"}`}
                  >
                    <CheckCircle2 size={16} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center mb-6">
            <AlertCircle className="text-zinc-700" size={32} />
          </div>
          <h4 className="text-white font-bold mb-2">No tasks found</h4>
          <p className="text-zinc-500 text-sm">Add a new task or change your filters to see more.</p>
        </div>
      )}
    </div>
  );
}
