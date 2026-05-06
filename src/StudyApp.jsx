import { useState, useEffect } from "react";
import { RoutineView } from "./cst_routine";
import { TaskView } from "./study_task_manager";
import { 
  Calendar, 
  CheckSquare, 
  LayoutDashboard, 
  User, 
  Clock, 
  TrendingUp,
  Award,
  Bell,
  ChevronRight,
  LogOut,
  LogIn
} from "lucide-react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";

export default function StudyApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [tasks, setTasks] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeTasks = () => {};
    
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      
      if (user) {
        // Listen for tasks to update stats
        const q = query(
          collection(db, "users", user.uid, "tasks"),
          orderBy("createdAt", "desc")
        );
        
        unsubscribeTasks = onSnapshot(q, (snapshot) => {
          const taskList = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setTasks(taskList);
        });
      } else {
        setTasks([]);
      }
    });

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      unsubscribeAuth();
      unsubscribeTasks();
      clearInterval(timer);
    };
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full" />
        
        <div className="max-w-md w-full bg-zinc-900/50 border border-white/5 backdrop-blur-xl p-12 rounded-[40px] text-center shadow-2xl relative z-10">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/20">
            <Award size={40} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">StudyFlow</h2>
          <p className="text-zinc-400 mb-10 font-medium leading-relaxed">Elevate your study routine with real-time focus tracking and AI-powered planning.</p>
          <button 
            onClick={handleLogin}
            className="w-full py-4 px-6 bg-white text-zinc-950 font-black rounded-2xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-[0.98]"
          >
            <LogIn size={20} />
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "Completed").length,
    efficiency: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === "Completed").length / tasks.length) * 100) : 0,
    timeStudied: tasks.reduce((sum, t) => sum + (t.timeSpent || 0), 0),
    streak: 0
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { id: "routine", label: "Study Routine", icon: <Calendar size={20} /> },
    { id: "tasks", label: "Task Manager", icon: <CheckSquare size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-zinc-900/50 backdrop-blur-xl border-r border-white/5 flex flex-col p-8 lg:static lg:block hidden">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Award size={22} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">StudyFlow</span>
        </div>

        <nav className="space-y-2 flex-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id 
                  ? "bg-indigo-500/10 text-indigo-400" 
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              <span className={`${activeTab === item.id ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-400"}`}>
                {item.icon}
              </span>
              <span className="text-sm font-semibold">{item.label}</span>
              {activeTab === item.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Weekly Goal</span>
              <span className="text-xs font-semibold text-indigo-400">{stats.efficiency}%</span>
            </div>
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000"
                style={{ width: `${stats.efficiency}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-400 text-center">{stats.completed} of {stats.total} tasks completed</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-y-auto relative">
        {/* Animated Background Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto p-6 lg:p-12">
          {/* Header */}
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
                {activeTab === "dashboard" ? "Good Afternoon!" : menuItems.find(i => i.id === activeTab).label}
              </h1>
              <p className="text-zinc-400 font-medium">
                {currentTime.toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
                <Bell size={20} />
              </button>
              <button 
                onClick={handleLogout}
                className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/5 flex items-center justify-center overflow-hidden">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" />
                ) : (
                  <User size={22} className="text-zinc-500" />
                )}
              </div>
            </div>
          </header>

          {/* Views */}
          <div className="transition-all duration-300">
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "Tasks Done", value: stats.completed, icon: <CheckSquare size={24} />, color: "from-blue-500/20 to-blue-600/20", iconColor: "text-blue-400", border: "border-blue-500/10" },
                    { label: "Efficiency", value: `${stats.efficiency}%`, icon: <TrendingUp size={24} />, color: "from-emerald-500/20 to-emerald-600/20", iconColor: "text-emerald-400", border: "border-emerald-500/10" },
                    { label: "Study Time", value: `${Math.floor(stats.timeStudied / 60)}h ${stats.timeStudied % 60}m`, icon: <Clock size={24} />, color: "from-amber-500/20 to-amber-600/20", iconColor: "text-amber-400", border: "border-amber-500/10" },
                    { label: "Streak", value: `${stats.streak} Days`, icon: <Award size={24} />, color: "from-rose-500/20 to-rose-600/20", iconColor: "text-rose-400", border: "border-rose-500/10" },
                  ].map((stat, i) => (
                    <div key={i} className={`p-8 rounded-3xl bg-zinc-900/40 border ${stat.border} backdrop-blur-sm relative overflow-hidden group hover:bg-zinc-900/60 transition-all duration-300`}>
                      <div className={`absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br ${stat.color} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      <div className="flex justify-between items-start relative z-10">
                        <div>
                          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">{stat.label}</p>
                          <h3 className="text-3xl font-black text-white">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-2xl bg-zinc-800/50 ${stat.iconColor} shadow-inner shadow-white/5`}>
                          {stat.icon}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 p-8 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-8">
                      <h4 className="text-xl font-bold text-white">Focus Overview</h4>
                      <button onClick={() => setActiveTab("routine")} className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">See full routine</button>
                    </div>
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-white/5 rounded-2xl">
                      <p className="text-zinc-500 text-sm font-medium">Visualization Coming Soon</p>
                    </div>
                  </div>

                  <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Quick Task</h4>
                      <p className="text-zinc-400 text-sm mb-8 leading-relaxed">Have a sudden idea? Add it to your list in a second.</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab("tasks")}
                      className="w-full py-4 rounded-2xl bg-white text-zinc-950 font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5"
                    >
                      <PlusIcon size={18} /> Open Manager
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "routine" && <RoutineView user={user} />}
            {activeTab === "tasks" && <TaskView user={user} />}
          </div>
        </div>
      </main>
    </div>
  );
}

function PlusIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
