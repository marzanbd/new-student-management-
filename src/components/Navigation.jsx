import {
  LayoutDashboard,
  CalendarCheck,
  CheckSquare,
  BookOpen,
  User,
  GraduationCap
} from 'lucide-react';

export default function Navigation({ currentTab, setTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', bangla: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'routine', label: 'Routine', bangla: 'ক্লাস রুটিন', icon: CalendarCheck },
    { id: 'tasks', label: 'Tasks & Focus', bangla: 'টাস্ক ও পোমোডোরো', icon: CheckSquare },
    { id: 'subjects', label: 'Subjects', bangla: 'বিষয়সমূহ', icon: BookOpen },
    { id: 'profile', label: 'Profile', bangla: 'প্রোফাইল', icon: User }
  ];

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-64 p-6 glass-panel border-r border-slate-200/80 dark:border-white/5 h-[calc(100vh-2rem)] sticky top-4 rounded-3xl m-4 z-40">
        {/* App Brand */}
        <div className="flex items-center gap-3 px-3 py-2 mb-8">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <GraduationCap size={24} />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight leading-none">
              PolyRoutine
            </h2>
            <span className="text-[11px] font-semibold text-indigo-500 dark:text-indigo-400">
              CST 4th Semester
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer group text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
                }`}
              >
                <Icon
                  size={20}
                  className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors'}
                />
                <div className="flex flex-col">
                  <span>{item.label}</span>
                  <span className={`text-[10px] ${isActive ? 'text-indigo-100' : 'text-slate-400 dark:text-slate-500'}`}>
                    {item.bangla}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom semester badge */}
        <div className="mt-auto p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-center">
          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Exam Target: 3.8+ GPA 🏆
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Polytechnic Computer Tech
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Dock */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-2.5 px-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl border-t border-slate-200/80 dark:border-white/10 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 font-bold scale-105'
                  : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              <div className={`p-1.5 rounded-xl ${isActive ? 'bg-indigo-500/15' : ''}`}>
                <Icon size={20} />
              </div>
              <span className="text-[11px] leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
