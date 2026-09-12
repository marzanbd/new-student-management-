import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import AuthPage from './views/AuthPage';
import AuthModal from './components/AuthModal';
import PomodoroModal from './components/PomodoroModal';
import SmartRoutineGeneratorModal from './components/SmartRoutineGeneratorModal';
import AcademicOnboardingModal from './components/AcademicOnboardingModal';
import ToastContainer from './components/ToastContainer';
import ErrorBoundary from './components/ErrorBoundary';

function MainRouter() {
  const {
    viewMode,
    switchViewMode,
    isGeneratorOpen,
    setIsGeneratorOpen,
    isOnboardingActive,
    setIsOnboardingActive,
    currentUser,
    profile
  } = useRoutine();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isPomodoroOpen, setIsPomodoroOpen] = useState(false);
  const [selectedPomodoroTask, setSelectedPomodoroTask] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('signin');

  const handleOpenAuth = (tab = 'signin') => {
    setAuthModalTab(tab);
    switchViewMode('auth', tab);
  };

  const handleOpenPomodoro = (task = null) => {
    setSelectedPomodoroTask(task);
    setIsPomodoroOpen(true);
  };

  // If visitor is on dedicated Auth Page
  if (viewMode === 'auth') {
    return (
      <>
        <AuthPage onBackToHome={() => switchViewMode('landing')} />
        <ToastContainer />
      </>
    );
  }

  // If visitor is on public Landing Page
  if (viewMode === 'landing') {
    return (
      <>
        <LandingPage
          onOpenAuth={handleOpenAuth}
          onOpenGenerator={() => setIsGeneratorOpen(true)}
        />
        <AuthModal
          key={authModalTab}
          isOpen={isAuthModalOpen}
          initialTab={authModalTab}
          onClose={() => setIsAuthModalOpen(false)}
        />
        <SmartRoutineGeneratorModal
          isOpen={isGeneratorOpen}
          onClose={() => setIsGeneratorOpen(false)}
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

        {/* Workstation Views with Fluid Page Transitions */}
        <main className="flex-1 pb-20 md:pb-8">
          <AnimatePresence mode="wait">
            {currentTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <Dashboard
                  setTab={setCurrentTab}
                  onOpenPomodoro={() => handleOpenPomodoro()}
                />
              </motion.div>
            )}

            {currentTab === 'routine' && (
              <motion.div
                key="routine"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <RoutineEditor />
              </motion.div>
            )}

            {currentTab === 'tasks' && (
              <motion.div
                key="tasks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <TasksView
                  onOpenPomodoroForTask={(task) => handleOpenPomodoro(task)}
                />
              </motion.div>
            )}

            {currentTab === 'subjects' && (
              <motion.div
                key="subjects"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <SubjectsManager />
              </motion.div>
            )}

            {currentTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <Profile />
              </motion.div>
            )}
          </AnimatePresence>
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
        key={authModalTab}
        isOpen={isAuthModalOpen}
        initialTab={authModalTab}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Smart Routine Generator Modal (All Polytechnic Shift & Notes Builder) */}
      <SmartRoutineGeneratorModal
        key={`${currentUser?.id || 'guest'}-${profile?.department}-${profile?.shift}-${isGeneratorOpen}`}
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
      />

      {/* Student Academic Setup Wizard & Routine Synthesis Loading Modal */}
      <AcademicOnboardingModal
        key={`onboard-${currentUser?.id || 'guest'}-${isOnboardingActive}`}
        isOpen={isOnboardingActive}
        onClose={() => setIsOnboardingActive(false)}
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
