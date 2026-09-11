import { useState } from 'react';
import { RoutineProvider } from './context/RoutineContext';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import RoutineEditor from './views/RoutineEditor';
import SubjectsManager from './views/SubjectsManager';
import TasksView from './views/TasksView';
import Profile from './views/Profile';
import PomodoroModal from './components/PomodoroModal';
import ToastContainer from './components/ToastContainer';
import ErrorBoundary from './components/ErrorBoundary';

function MainApp() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isPomodoroOpen, setIsPomodoroOpen] = useState(false);
  const [selectedPomodoroTask, setSelectedPomodoroTask] = useState(null);

  const handleOpenPomodoro = (task = null) => {
    setSelectedPomodoroTask(task);
    setIsPomodoroOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] relative overflow-x-hidden selection:bg-indigo-500/30">
      {/* Background ambient glowing spheres for modern glass aesthetic */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/10 dark:bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-[40%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[100px] pointer-events-none -z-10" />

      {/* Navigation (Sidebar on Desktop, Bottom dock on Mobile) */}
      <Navigation currentTab={currentTab} setTab={setCurrentTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 px-4 md:px-8 py-4 max-w-7xl mx-auto w-full">
        {/* Top Header */}
        <Header onOpenAuth={() => setCurrentTab('profile')} />

        {/* Dynamic Views */}
        <main className="flex-1">
          {currentTab === 'dashboard' && (
            <Dashboard
              setTab={setCurrentTab}
              onOpenPomodoro={() => handleOpenPomodoro()}
            />
          )}

          {currentTab === 'routine' && (
            <RoutineEditor />
          )}

          {currentTab === 'tasks' && (
            <TasksView
              onOpenPomodoroForTask={(task) => handleOpenPomodoro(task)}
            />
          )}

          {currentTab === 'subjects' && (
            <SubjectsManager />
          )}

          {currentTab === 'profile' && (
            <Profile />
          )}
        </main>
      </div>

      {/* Global Interactive Pomodoro Timer Modal */}
      <PomodoroModal
        isOpen={isPomodoroOpen}
        onClose={() => {
          setIsPomodoroOpen(false);
          setSelectedPomodoroTask(null);
        }}
        selectedTask={selectedPomodoroTask}
      />

      {/* Global Floating Toast Alert Container */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <RoutineProvider>
        <MainApp />
      </RoutineProvider>
    </ErrorBoundary>
  );
}
