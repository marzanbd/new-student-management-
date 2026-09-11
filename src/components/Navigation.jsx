import { LayoutDashboard, Calendar, CheckSquare, BookOpen, Settings } from 'lucide-react';

export default function Navigation({ currentTab, setTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'routine', label: 'Schedule', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'profile', label: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 border-r border-[var(--surface-border)] p-4 min-h-screen bg-[var(--bg-base)]">
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-3 py-4 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-sm tracking-tighter">
            PR
          </div>
          <div>
            <div className="font-heading font-bold text-sm leading-tight text-[var(--text-main)]">
              PolyRoutine
            </div>
            <div className="text-[10px] text-[var(--text-subtle)] font-medium">
              CST 4th Semester
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)]'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Target */}
        <div className="p-3 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] mt-auto text-[11px] text-[var(--text-muted)]">
          <div className="font-semibold text-[var(--text-main)] mb-0.5">Study Focus Target</div>
          <div>Daily Goal: 5 Hours / Day</div>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-base)]/95 backdrop-blur-md border-t border-[var(--surface-border)] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center py-1.5 px-3 rounded-lg text-[10px] font-medium transition-all ${
                isActive
                  ? 'text-[var(--text-main)] font-semibold'
                  : 'text-[var(--text-subtle)] hover:text-[var(--text-muted)]'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[var(--text-main)] mb-0.5' : 'text-[var(--text-subtle)] mb-0.5'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
