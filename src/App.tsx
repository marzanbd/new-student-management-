import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WifiOff } from 'lucide-react';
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
import AuthModal, { type AuthModalOptions } from './components/AuthModal';
import PomodoroModal from './components/PomodoroModal';
import LevelUpModal from './components/LevelUpModal';
import ToastContainer from './components/ToastContainer';
import ErrorBoundary from './components/ErrorBoundary';
import { DUSK_EASE } from './utils/motion';
import type { AppTab, CampusShift, RoutineSlot, StudyTask } from './types/routine';

const VALID_TABS: readonly AppTab[] = ['dashboard', 'routine', 'tasks', 'subjects', 'profile'];

function readTabFromHash(): AppTab | null {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0] as AppTab;
  return VALID_TABS.includes(hash) ? hash : null;
}

interface AuthModalState {
  open: boolean;
  tab: 'signin' | 'signup';
  departmentId: string;
  shift: CampusShift;
  notice?: string;
}

function OfflineRequiredOverlay() {
  return (
    <div
      className="fixed inset-0 z-[var(--z-toast)] grid place-items-center p-4 bg-scrim"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-guard-title"
    >
      <div className="dusk-panel w-full max-w-md p-6 sm:p-7 space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-accent-2-tint text-accent-2 inline-flex items-center justify-center mx-auto">
          <WifiOff size={22} aria-hidden="true" />
        </div>
        <h2 id="offline-guard-title" className="text-xl font-display font-medium text-ink">
          Internet connection required
        </h2>
        <p className="text-sm text-ink-2 leading-relaxed">
          PolyRoutine runs online so your timetable, tasks, score, and level stay synced automatically across every device. Reconnect to continue.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="dusk-btn dusk-btn--primary w-full"
          >
            Check connection
          </button>
        </div>
      </div>
    </div>
  );
}

function MainRouter() {
  const { viewMode, switchViewMode, currentUser, authReady, isOnline } = useRoutine();
  const isAuthorized = Boolean(currentUser && !currentUser.needsOnboarding);

  const [currentTab, setCurrentTab] = useState<AppTab>(() => readTabFromHash() || 'dashboard');
  const [isPomodoroOpen, setIsPomodoroOpen] = useState(false);
  const [selectedPomodoroTask, setSelectedPomodoroTask] = useState<StudyTask | RoutineSlot | null>(
    null
  );

  const [authModal, setAuthModal] = useState<AuthModalState>(() => {
    const requestedProtectedTab = readTabFromHash();
    if (requestedProtectedTab && !isAuthorized && authReady) {
      return {
        open: true,
        tab: 'signin',
        departmentId: 'cst',
        shift: '2nd',
        notice: 'Sign in with Google or email to enter your polytechnic workstation.'
      };
    }
    return {
      open: false,
      tab: 'signin',
      departmentId: 'cst',
      shift: '2nd'
    };
  });

  const openAuthModal = useCallback((options?: AuthModalOptions) => {
    setAuthModal({
      open: true,
      tab: options?.tab ?? 'signin',
      departmentId: options?.departmentId ?? 'cst',
      shift: options?.shift ?? '2nd',
      notice: options?.notice
    });
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModal((prev) => ({ ...prev, open: false, notice: undefined }));
  }, []);

  // Strict auth gate on URL hash navigation
  useEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
      if (raw === 'landing') {
        switchViewMode('landing');
        return;
      }
      if (VALID_TABS.includes(raw as AppTab)) {
        if (!isAuthorized) {
          if (authReady) {
            window.history.replaceState(null, '', '#/landing');
            switchViewMode('landing');
            openAuthModal({
              tab: 'signin',
              notice: 'Sign in or create an account to open your polytechnic workstation.'
            });
          }
          return;
        }
        setCurrentTab(raw as AppTab);
        switchViewMode('app');
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [authReady, isAuthorized, openAuthModal, switchViewMode]);

  const handleSelectTab = useCallback(
    (tab: AppTab) => {
      if (!isAuthorized) {
        openAuthModal({
          tab: 'signin',
          notice: 'Sign in or create an account to open your workstation.'
        });
        return;
      }
      setCurrentTab(tab);
      if (window.location.hash !== `#/${tab}`) {
        window.history.replaceState(null, '', `#/${tab}`);
      }
    },
    [isAuthorized, openAuthModal]
  );

  const effectiveViewMode = isAuthorized ? viewMode : 'landing';
  const showAuthDialog = Boolean(currentUser?.needsOnboarding) || (!isAuthorized && authModal.open);

  useEffect(() => {
    if (!authReady) return;
    if (effectiveViewMode === 'landing' && window.location.hash !== '#/landing') {
      window.history.replaceState(null, '', '#/landing');
    } else if (effectiveViewMode === 'app' && window.location.hash === '#/landing') {
      window.history.replaceState(null, '', `#/${currentTab}`);
    }
  }, [authReady, effectiveViewMode, currentTab]);

  const handleOpenPomodoro = useCallback((task: StudyTask | RoutineSlot | null = null) => {
    setSelectedPomodoroTask(task);
    setIsPomodoroOpen(true);
  }, []);

  if (effectiveViewMode === 'landing') {
    return (
      <>
        <LandingPage onOpenAuth={openAuthModal} />
        <AuthModal
          isOpen={showAuthDialog}
          initialTab={authModal.tab}
          initialDepartmentId={authModal.departmentId}
          initialShift={authModal.shift}
          notice={authModal.notice}
          onClose={closeAuthModal}
        />
        {!isOnline && <OfflineRequiredOverlay />}
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <a className="dusk-skip" href="#workstation-main">
        Skip to workspace
      </a>

      <Navigation
        currentTab={currentTab}
        setTab={handleSelectTab}
        onOpenSettings={() => handleSelectTab('profile')}
      />

      <Header currentTab={currentTab} onOpenSettings={() => handleSelectTab('profile')} />

      <main id="workstation-main" className="flex-1 container py-6 sm:py-8 pb-24 md:pb-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0.01, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: DUSK_EASE }}
          >
            {currentTab === 'dashboard' && (
              <Dashboard
                setTab={handleSelectTab}
                onOpenPomodoro={(task) => handleOpenPomodoro(task)}
              />
            )}

            {currentTab === 'routine' && <RoutineEditor />}

            {currentTab === 'tasks' && (
              <TasksView onOpenPomodoroForTask={(task) => handleOpenPomodoro(task)} />
            )}

            {currentTab === 'subjects' && <SubjectsManager />}

            {currentTab === 'profile' && <Profile />}
          </motion.div>
        </AnimatePresence>
      </main>

      <PomodoroModal
        isOpen={isPomodoroOpen}
        onClose={() => {
          setIsPomodoroOpen(false);
          setSelectedPomodoroTask(null);
        }}
        selectedTask={selectedPomodoroTask}
      />

      <LevelUpModal />

      <AuthModal
        isOpen={showAuthDialog}
        initialTab={authModal.tab}
        initialDepartmentId={authModal.departmentId}
        initialShift={authModal.shift}
        notice={authModal.notice}
        onClose={closeAuthModal}
      />

      {!isOnline && <OfflineRequiredOverlay />}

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
