import { useState } from 'react';
import { RoutineProvider } from './context/RoutineContext';
import { useRoutine } from './context/useRoutine';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import RoutineEditor from './views/RoutineEditor';
import SubjectsManager from './views/SubjectsManager';
import TasksView from './views/TasksView';
import Profile from './views/Profile';
import LandingPage from './views/LandingPage';
import AuthModal from './components/AuthModal';
import PomodoroModal from './components/PomodoroModal';
import ToastContainer from './components/ToastContainer';
import ErrorBoundary from './components/ErrorBoundary';

function MainRouter() {
  const { viewMode } = useRoutine();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isPomodoroOpen, setIsPomodoroOpen] = useState(false);
  const [selectedPomodoroTask, setSelectedPomodoroTask] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleOpenPomodoro = (task = null) => {
    setSelectedPomodoroTask(task);
    setIsPomodoroOpen(true);
  };

  // If visitor is on public Landing Page
  if (viewMode === 'landing') {
    return (
      <>
        <LandingPage onOpenAuth={() => setIsAuthModalOpen(true)} />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
        <ToastContainer />
      </>
    );
  }

  // Workstation View
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex flex-col md:flex-row antialiased selection:bg-white selection:text-black">
      {/* Desktop Sidebar & Mobile Dock */}
      <Navigation currentTab={currentTab} setTab={setCurrentTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        {/* Top Header with Account Profile */}
        <Header onOpenSettings={() => setCurrentTab('profile')} />

        {/* Workstation Views */}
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

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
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
        <MainRouter />
      </RoutineProvider>
    </ErrorBoundary>
  );
}
