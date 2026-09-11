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
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex flex-col md:flex-row antialiased selection:bg-white selection:text-black">
      {/* Sidebar Navigation */}
      <Navigation currentTab={currentTab} setTab={setCurrentTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        {/* Top Header */}
        <Header onOpenSettings={() => setCurrentTab('profile')} />

        {/* Tab Views */}
        <main className="flex-1 pb-20 md:pb-8">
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

      {/* Focus Timer Modal */}
      <PomodoroModal
        isOpen={isPomodoroOpen}
        onClose={() => {
          setIsPomodoroOpen(false);
          setSelectedPomodoroTask(null);
        }}
        selectedTask={selectedPomodoroTask}
      />

      {/* Floating Notifications */}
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
