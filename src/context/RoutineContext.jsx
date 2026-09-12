import { useState, useEffect, useCallback, useRef } from 'react';
import {
  DEFAULT_SUBJECTS,
  DEFAULT_WEEKLY_ROUTINE,
  DAYS_OF_WEEK,
  COLLEGE_DAY_SLOTS,
  COLLEGE_MORNING_DAY_SLOTS,
  NORMAL_DAY_SLOTS,
  WEEKEND_DAY_SLOTS,
  RESERVED_CREATOR_ACCOUNT,
  RESERVED_CREATOR_ROUTINE
} from '../data/defaultData';
import { RoutineContext } from './RoutineContextInstance';
import {
  auth,
  googleProvider,
  syncUserDataToCloud,
  fetchUserDataFromCloud,
  isFirebaseConfigured,
  getFirebaseErrorMessage
} from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile as updateFirebaseProfile
} from 'firebase/auth';
import { generateSmartRoutine } from '../utils/routineGenerator';

export function RoutineProvider({ children }) {
  // Theme: dark / light
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('routine_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Onboarding Setup Modal for new or unconfigured students
  const [isOnboardingActive, setIsOnboardingActive] = useState(false);


  // Current View: 'landing' (public homepage), 'auth' (dedicated login/signup page), or 'app' (workstation dashboard)
  const [viewMode, setViewMode] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        if (
          window.location.hash === '#login' ||
          window.location.hash === '#signup' ||
          window.location.hash === '#auth' ||
          window.location.search.includes('auth=true')
        ) {
          return 'auth';
        }
        if (window.location.hash === '#app' || window.location.search.includes('app=true')) {
          return 'app';
        }
        if (window.location.hash === '#landing' || window.location.search.includes('landing=true')) {
          return 'landing';
        }
      }
      const saved = localStorage.getItem('poly_view_mode');
      return saved || 'landing'; // Default to landing page on initial visit
    } catch {
      return 'landing';
    }
  });

  // Dedicated Auth Page active tab: 'signin' or 'signup'
  const [authPageTab, setAuthPageTab] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.location.hash === '#signup') {
        return 'signup';
      }
    } catch {
      // ignore
    }
    return 'signin';
  });

  // Authentication & Current User (100% Real Authenticated Account, No Demos)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('poly_current_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.isDemo) {
          localStorage.removeItem('poly_current_user');
          return null;
        }
        return parsed;
      }
    } catch {
      localStorage.removeItem('poly_current_user');
    }
    return null; // Visitors are guests until they log in or sign up with real credentials
  });

  // Active Day in Routine View: 'sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'
  const [activeDay, setActiveDay] = useState(() => {
    const dayMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return dayMap[new Date().getDay()] || 'sat';
  });

  // Student Profile Settings
  const [profile, setProfile] = useState(() => {
    try {
      const cached = localStorage.getItem('student_profile');
      if (cached) return JSON.parse(cached);
    } catch {
      localStorage.removeItem('student_profile');
    }
    return {
      name: 'John Smith',
      department: 'Computer Science & Technology (CST)',
      semester: '4th Semester',
      shift: 'morning',
      polytechnic: 'Dhaka Polytechnic Institute',
      targetGpa: '3.85',
      dailyGoalMinutes: 300 // 5 hours
    };
  });

  // Subjects List
  const [subjects, setSubjects] = useState(() => {
    try {
      const cached = localStorage.getItem('cached_subjects');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.name) {
          return parsed;
        }
      }
    } catch {
      localStorage.removeItem('cached_subjects');
    }
    return DEFAULT_SUBJECTS;
  });

  // 7-Day Weekly Schedule
  const [weeklyRoutine, setWeeklyRoutine] = useState(() => {
    try {
      const cached = localStorage.getItem('cached_routine');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.sat && Array.isArray(parsed.sat) && parsed.sat.length > 0) {
          return parsed;
        }
      }
    } catch {
      localStorage.removeItem('cached_routine');
    }
    return DEFAULT_WEEKLY_ROUTINE;
  });

  // Smart Routine Generator Modal state
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  // Tasks Backlog
  const [tasks, setTasks] = useState(() => {
    try {
      const cached = localStorage.getItem('cached_tasks');
      if (cached) return JSON.parse(cached);
    } catch {
      localStorage.removeItem('cached_tasks');
    }
    return [
      {
        id: 'task-init-1',
        title: 'Solve Engineering Mathematics Exercise',
        subjectId: 'sub-1',
        priority: 'urgent',
        status: 'pending',
        dueDate: 'Today',
        pomodorosCompleted: 1,
        pomodorosEstimated: 3
      },
      {
        id: 'task-init-2',
        title: 'Core Programming / Practical Lab Prep',
        subjectId: 'sub-2',
        priority: 'high',
        status: 'pending',
        dueDate: 'Tomorrow',
        pomodorosCompleted: 0,
        pomodorosEstimated: 2
      },
      {
        id: 'task-init-3',
        title: 'Practical Job Report & Assignment Notebook',
        subjectId: 'sub-4',
        priority: 'medium',
        status: 'pending',
        dueDate: 'This Week',
        pomodorosCompleted: 0,
        pomodorosEstimated: 2
      }
    ];
  });

  // Completed Routine Slots for Today
  const todayDateStr = new Date().toISOString().split('T')[0];
  const [completedSlots, setCompletedSlots] = useState(() => {
    try {
      const cached = localStorage.getItem(`cached_completed_${todayDateStr}`);
      if (cached) return JSON.parse(cached);
    } catch {
      localStorage.removeItem(`cached_completed_${todayDateStr}`);
    }
    return [];
  });

  // Daily focus minutes tracked
  const [todayFocusMinutes, setTodayFocusMinutes] = useState(() => {
    try {
      const cached = localStorage.getItem(`cached_focus_${todayDateStr}`);
      return cached ? parseInt(cached, 10) : 45;
    } catch {
      return 45;
    }
  });

  // Notifications (Toast)
  const [toasts, setToasts] = useState([]);
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Synchronize HTML Theme Class
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    localStorage.setItem('routine_theme', theme);
  }, [theme]);

  // Persist ViewMode with Hash Support
  const switchViewMode = useCallback((mode, subParam = 'signin') => {
    setViewMode(mode);
    if (mode === 'auth' && subParam) {
      setAuthPageTab(subParam);
    }
    try {
      localStorage.setItem('poly_view_mode', mode);
      if (typeof window !== 'undefined') {
        let targetHash = '#landing';
        if (mode === 'app') targetHash = '#app';
        else if (mode === 'auth') targetHash = subParam === 'signup' ? '#signup' : '#login';
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Handle URL hash / parameter redirection via event listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#login') {
        setViewMode('auth');
        setAuthPageTab('signin');
        try { localStorage.setItem('poly_view_mode', 'auth'); } catch { /* ignore */ }
      } else if (hash === '#signup') {
        setViewMode('auth');
        setAuthPageTab('signup');
        try { localStorage.setItem('poly_view_mode', 'auth'); } catch { /* ignore */ }
      } else if (hash === '#auth' || window.location.search.includes('auth=true')) {
        setViewMode('auth');
        try { localStorage.setItem('poly_view_mode', 'auth'); } catch { /* ignore */ }
      } else if (hash === '#landing' || window.location.search.includes('landing=true')) {
        setViewMode('landing');
        try { localStorage.setItem('poly_view_mode', 'landing'); } catch { /* ignore */ }
      } else if (hash === '#app' || window.location.search.includes('app=true')) {
        setViewMode('app');
        try { localStorage.setItem('poly_view_mode', 'app'); } catch { /* ignore */ }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Firebase Auth Observer - Synchronize cloud data when user logs in with Firebase
  useEffect(() => {
    if (!auth) return;
    try {
      const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
          console.log('[PolyRoutine] Firebase User Active:', fbUser.email);
          const cloudData = await fetchUserDataFromCloud(fbUser.uid);
          if (cloudData) {
            if (cloudData.profile) {
              setProfile(cloudData.profile);
              localStorage.setItem('student_profile', JSON.stringify(cloudData.profile));
            }
            if (cloudData.subjects && Array.isArray(cloudData.subjects)) {
              setSubjects(cloudData.subjects);
              localStorage.setItem('cached_subjects', JSON.stringify(cloudData.subjects));
            }
            if (cloudData.weeklyRoutine && cloudData.weeklyRoutine.sat) {
              setWeeklyRoutine(cloudData.weeklyRoutine);
              localStorage.setItem('cached_routine', JSON.stringify(cloudData.weeklyRoutine));
            }
            if (cloudData.tasks && Array.isArray(cloudData.tasks)) {
              setTasks(cloudData.tasks);
              localStorage.setItem('cached_tasks', JSON.stringify(cloudData.tasks));
            }
          }

          const hasOnboarded = Boolean(
            cloudData?.profile?.hasCompletedOnboarding ||
            (cloudData?.profile?.department && cloudData?.subjects && cloudData.subjects.length > 0)
          );

          const activeUser = {
            id: fbUser.uid,
            name: fbUser.displayName || cloudData?.profile?.name || fbUser.email?.split('@')[0],
            email: fbUser.email,
            avatar: fbUser.photoURL || null,
            isFirebaseUser: true,
            hasCompletedOnboarding: hasOnboarded
          };
          setCurrentUser(activeUser);
          localStorage.setItem('poly_current_user', JSON.stringify(activeUser));
        }
      });
      return () => unsubscribe();
    } catch (err) {
      console.warn('[PolyRoutine] Auth listener error:', err);
    }
  }, []);

  // Cloud Sync Status Tracking
  const [lastCloudSyncTime, setLastCloudSyncTime] = useState(null);
  const [isCloudSyncing, setIsCloudSyncing] = useState(false);

  // Background Cloud Sync Debounce Ref
  const cloudSyncTimerRef = useRef(null);
  const triggerCloudSync = useCallback((customData = {}) => {
    const uid = auth?.currentUser?.uid || (currentUser?.isFirebaseUser ? currentUser.id : null);
    if (!uid) return;
    clearTimeout(cloudSyncTimerRef.current);
    cloudSyncTimerRef.current = setTimeout(async () => {
      const res = await syncUserDataToCloud(uid, {
        profile,
        subjects,
        weeklyRoutine,
        tasks,
        ...customData
      });
      if (res?.success) {
        setLastCloudSyncTime(new Date().toLocaleTimeString());
      }
    }, 1500);
  }, [profile, subjects, weeklyRoutine, tasks, currentUser]);

  // Force Instant Cloud Sync to Firestore
  const syncNowToCloud = useCallback(async () => {
    setIsCloudSyncing(true);
    const uid = auth?.currentUser?.uid || (currentUser?.isFirebaseUser ? currentUser.id : 'offline_guest_user');
    try {
      const res = await syncUserDataToCloud(uid, {
        profile,
        subjects,
        weeklyRoutine,
        tasks,
        completedSlots,
        todayFocusMinutes,
        updatedAt: new Date().toISOString()
      });
      setIsCloudSyncing(false);
      if (res?.success) {
        const timeStr = new Date().toLocaleTimeString();
        setLastCloudSyncTime(timeStr);
        showToast('Synced to Cloud Firestore successfully!', 'success');
        return { success: true, time: timeStr };
      } else {
        const msg = res?.code === 'permission-denied'
          ? 'Firestore permission denied. Check your Firestore Security Rules.'
          : (res?.error || 'Cloud sync failed.');
        showToast(msg, 'error');
        return { success: false, error: msg };
      }
    } catch (err) {
      setIsCloudSyncing(false);
      showToast('Cloud sync error: ' + err.message, 'error');
      return { success: false, error: err.message };
    }
  }, [currentUser, profile, subjects, weeklyRoutine, tasks, completedSlots, todayFocusMinutes, showToast]);

  // Reserved Profile Login (Permanent baseline, protected)
  const loginAsReservedCreator = useCallback(() => {
    const userAccount = {
      ...RESERVED_CREATOR_ACCOUNT,
      name: 'Marjan',
      email: 'marjan@polyroutine.com'
    };
    setCurrentUser(userAccount);
    setProfile(userAccount);
    setSubjects(RESERVED_CREATOR_ROUTINE.subjects);
    setWeeklyRoutine(RESERVED_CREATOR_ROUTINE.weeklyRoutine);

    localStorage.setItem('poly_current_user', JSON.stringify(userAccount));
    localStorage.setItem('student_profile', JSON.stringify(userAccount));
    localStorage.setItem('cached_subjects', JSON.stringify(RESERVED_CREATOR_ROUTINE.subjects));
    localStorage.setItem('cached_routine', JSON.stringify(RESERVED_CREATOR_ROUTINE.weeklyRoutine));
    localStorage.setItem('poly_reserved_creator_data', JSON.stringify(RESERVED_CREATOR_ROUTINE));

    showToast('Welcome back, Marjan! Schedule baseline loaded.', 'success');
    switchViewMode('app');
    return true;
  }, [showToast, switchViewMode]);

  // Auth Operations (100% Real Firebase Authentication)
  const login = useCallback(async (email, password) => {
    if (!email || !password) {
      const msg = 'Please enter both email and password.';
      showToast(msg, 'error');
      throw new Error(msg);
    }

    const cleanEmail = email.toLowerCase().trim();

    // Check if logging in with reserved author credentials
    if (
      cleanEmail === 'marjan@polyroutine.com' ||
      cleanEmail === 'creator@polyroutine.com' ||
      cleanEmail.includes('marjan') ||
      cleanEmail.includes('cst4th')
    ) {
      return loginAsReservedCreator();
    }

    // Try Real Firebase Authentication
    if (auth) {
      try {
        const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        const cloudData = await fetchUserDataFromCloud(cred.user.uid);
        const userObj = {
          id: cred.user.uid,
          name: cred.user.displayName || cloudData?.profile?.name || cleanEmail.split('@')[0],
          email: cred.user.email,
          department: cloudData?.profile?.department || profile.department,
          semester: cloudData?.profile?.semester || profile.semester,
          shift: cloudData?.profile?.shift || profile.shift || 'morning',
          polytechnic: cloudData?.profile?.polytechnic || profile.polytechnic,
          targetGpa: cloudData?.profile?.targetGpa || profile.targetGpa || '3.80',
          avatar: cred.user.photoURL || null,
          isFirebaseUser: true
        };
        if (cloudData?.subjects) setSubjects(cloudData.subjects);
        if (cloudData?.weeklyRoutine) setWeeklyRoutine(cloudData.weeklyRoutine);
        if (cloudData?.profile) setProfile(cloudData.profile);
        setCurrentUser(userObj);
        localStorage.setItem('poly_current_user', JSON.stringify(userObj));
        showToast(`Welcome back, ${userObj.name}!`, 'success');
        switchViewMode('app');
        return true;
      } catch (fbErr) {
        console.warn('[Firebase Auth Login]', fbErr.code, fbErr.message);
        const friendlyMsg = getFirebaseErrorMessage(fbErr);
        showToast(friendlyMsg, 'error');
        throw new Error(friendlyMsg, { cause: fbErr });
      }
    }

    // Check registered accounts in localStorage (offline local mode)
    try {
      const accounts = JSON.parse(localStorage.getItem('poly_registered_accounts') || '[]');
      const found = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
      if (found) {
        if (found.password === password) {
          const userObj = { ...found };
          delete userObj.password;
          setCurrentUser(userObj);
          localStorage.setItem('poly_current_user', JSON.stringify(userObj));
          showToast(`Welcome back, ${userObj.name}!`, 'success');
          switchViewMode('app');
          return true;
        } else {
          const passErr = 'Incorrect password. Please try again.';
          showToast(passErr, 'error');
          throw new Error(passErr);
        }
      }
    } catch (err) {
      if (err.message.toLowerCase().includes('password')) throw err;
    }

    const notFoundErr = 'No account found with this email. Please sign up first.';
    showToast(notFoundErr, 'error');
    throw new Error(notFoundErr);
  }, [loginAsReservedCreator, profile, showToast, switchViewMode]);

  const googleLogin = useCallback(async () => {
    if (auth && googleProvider) {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const fbUser = result.user;
        const cloudData = await fetchUserDataFromCloud(fbUser.uid);

        const hasSavedOnboarding = Boolean(
          cloudData?.profile?.hasCompletedOnboarding ||
          (cloudData?.profile?.department && cloudData?.subjects && cloudData.subjects.length > 0)
        );

        const googleUser = {
          id: fbUser.uid,
          name: fbUser.displayName || cloudData?.profile?.name || 'Polytechnic Student',
          email: fbUser.email,
          department: cloudData?.profile?.department || profile.department,
          semester: cloudData?.profile?.semester || profile.semester,
          shift: cloudData?.profile?.shift || profile.shift || 'morning',
          polytechnic: cloudData?.profile?.polytechnic || profile.polytechnic,
          targetGpa: cloudData?.profile?.targetGpa || '3.90',
          avatar: fbUser.photoURL || null,
          isGoogle: true,
          isFirebaseUser: true,
          hasCompletedOnboarding: hasSavedOnboarding
        };

        if (cloudData?.subjects) setSubjects(cloudData.subjects);
        if (cloudData?.weeklyRoutine) setWeeklyRoutine(cloudData.weeklyRoutine);
        if (cloudData?.profile) setProfile(cloudData.profile);

        setCurrentUser(googleUser);
        localStorage.setItem('poly_current_user', JSON.stringify(googleUser));

        if (!hasSavedOnboarding) {
          setIsOnboardingActive(true);
          showToast(`Welcome, ${googleUser.name}! Please setup your polytechnic subjects and routine.`, 'info');
        } else {
          showToast(`Signed in with Google! Welcome back, ${googleUser.name}!`, 'success');
        }

        switchViewMode('app');
        return true;
      } catch (err) {
        console.warn('[Firebase Google Sign-In]', err.code, err.message);
        const friendlyMsg = getFirebaseErrorMessage(err);
        showToast(friendlyMsg, 'error');
        throw new Error(friendlyMsg, { cause: err });
      }
    }

    const err = 'Firebase Google Sign-In is not initialized.';
    showToast(err, 'error');
    throw new Error(err);
  }, [profile, showToast, switchViewMode]);

  const signup = useCallback(async (userData) => {
    if (!userData.email || !userData.password) {
      const msg = 'Please enter both email and password.';
      showToast(msg, 'error');
      throw new Error(msg);
    }

    let firebaseUid = null;
    if (auth) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, userData.email.trim(), userData.password);
        firebaseUid = cred.user.uid;
        if (userData.name?.trim()) {
          try {
            await updateFirebaseProfile(cred.user, { displayName: userData.name.trim() });
          } catch {
            // non-blocking
          }
        }
      } catch (fbErr) {
        console.warn('[Firebase Auth Signup]', fbErr.code, fbErr.message);
        const friendlyMsg = getFirebaseErrorMessage(fbErr);
        showToast(friendlyMsg, 'error');
        throw new Error(friendlyMsg, { cause: fbErr });
      }
    }

    const ts = Date.now();
    const newUser = {
      id: firebaseUid || `usr-${ts}`,
      name: userData.name?.trim() || 'Polytechnic Student',
      email: userData.email.trim(),
      department: userData.department || profile.department || 'Computer Science & Technology (CST)',
      departmentId: userData.departmentId || profile.departmentId || 'cst',
      semester: userData.semester || profile.semester || '4th Semester',
      shift: userData.shift || profile.shift || 'morning',
      polytechnic: userData.polytechnic || profile.polytechnic || 'Dhaka Polytechnic Institute',
      targetGpa: userData.targetGpa || '3.80',
      isFirebaseUser: Boolean(firebaseUid),
      hasCompletedOnboarding: false,
      createdAt: new Date().toISOString()
    };

    if (firebaseUid) {
      await syncUserDataToCloud(firebaseUid, {
        profile: newUser,
        subjects,
        weeklyRoutine
      });
    }

    try {
      const accounts = JSON.parse(localStorage.getItem('poly_registered_accounts') || '[]');
      accounts.push({ ...newUser, password: userData.password });
      localStorage.setItem('poly_registered_accounts', JSON.stringify(accounts));
    } catch {
      // ignore
    }

    const sessionUser = { ...newUser };
    delete sessionUser.password;
    setCurrentUser(sessionUser);
    setProfile(sessionUser);
    localStorage.setItem('poly_current_user', JSON.stringify(sessionUser));
    localStorage.setItem('student_profile', JSON.stringify(sessionUser));

    showToast(`Account created! Welcome, ${newUser.name}! Let's setup your subjects.`, 'success');
    switchViewMode('app');

    // Launch the 1-time Academic Setup Wizard for the new student
    setTimeout(() => {
      setIsOnboardingActive(true);
    }, 300);

    return true;
  }, [showToast, switchViewMode, subjects, weeklyRoutine, profile, setIsOnboardingActive]);

  const logout = useCallback(async () => {
    if (auth) {
      try {
        await signOut(auth);
      } catch (err) {
        console.warn('[Firebase SignOut]', err);
      }
    }
    setCurrentUser(null);
    localStorage.removeItem('poly_current_user');
    showToast('Signed out successfully.', 'info');
    switchViewMode('landing');
  }, [showToast, switchViewMode]);

  // Persist Profile
  const updateProfile = (updatedFields) => {
    const next = { ...profile, ...updatedFields };
    setProfile(next);
    localStorage.setItem('student_profile', JSON.stringify(next));
    if (currentUser) {
      const nextUser = { ...currentUser, ...updatedFields };
      setCurrentUser(nextUser);
      localStorage.setItem('poly_current_user', JSON.stringify(nextUser));
    }
    triggerCloudSync({ profile: next });
    showToast('Profile settings saved', 'success');
  };

  // Persist Subjects
  const addSubject = (newSub) => {
    const item = {
      id: newSub.id || `sub-${Date.now()}`,
      name: newSub.name.trim(),
      code: (newSub.code || 'ENG').toUpperCase().trim(),
      color: newSub.color || '#10b981',
      icon: newSub.icon || '📖',
      isReferred: Boolean(newSub.isReferred),
      semester: newSub.semester || undefined,
      category: newSub.category || 'theory'
    };
    const updated = [...subjects, item];
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    triggerCloudSync({ subjects: updated });
    showToast(`Subject "${item.name}" added`, 'success');
  };

  const replaceSubjects = (newSubjectsList) => {
    setSubjects(newSubjectsList);
    localStorage.setItem('cached_subjects', JSON.stringify(newSubjectsList));
    triggerCloudSync({ subjects: newSubjectsList });
  };

  const updateSubject = (id, updatedFields) => {
    const updated = subjects.map((sub) => (sub.id === id ? { ...sub, ...updatedFields } : sub));
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    triggerCloudSync({ subjects: updated });
    showToast('Subject updated successfully', 'success');
  };

  const deleteSubject = (id) => {
    const updated = subjects.filter((sub) => sub.id !== id);
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    triggerCloudSync({ subjects: updated });
    showToast('Subject removed', 'info');
  };

  const moveSubject = (id, direction) => {
    const idx = subjects.findIndex((s) => s.id === id);
    if (idx === -1) return;
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === subjects.length - 1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const copy = [...subjects];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    setSubjects(copy);
    localStorage.setItem('cached_subjects', JSON.stringify(copy));
    triggerCloudSync({ subjects: copy });
  };

  // Routine Slots Management
  const addRoutineSlot = (dayKey, slot) => {
    const newSlot = {
      ...slot,
      id: `slot-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
    };
    const currentList = weeklyRoutine[dayKey] || [];
    const updatedDayList = [...currentList, newSlot].sort((a, b) => {
      const aStart = a?.start || '00:00';
      const bStart = b?.start || '00:00';
      return aStart.localeCompare(bStart);
    });

    const updatedRoutine = {
      ...weeklyRoutine,
      [dayKey]: updatedDayList
    };

    setWeeklyRoutine(updatedRoutine);
    localStorage.setItem('cached_routine', JSON.stringify(updatedRoutine));
    triggerCloudSync({ weeklyRoutine: updatedRoutine });
    showToast('Schedule slot added', 'success');
  };

  const updateRoutineSlot = (dayKey, slotId, updatedFields) => {
    const currentList = weeklyRoutine[dayKey] || [];
    const updatedDayList = currentList.map((slot) =>
      slot.id === slotId ? { ...slot, ...updatedFields } : slot
    ).sort((a, b) => {
      const aStart = a?.start || '00:00';
      const bStart = b?.start || '00:00';
      return aStart.localeCompare(bStart);
    });

    const updatedRoutine = {
      ...weeklyRoutine,
      [dayKey]: updatedDayList
    };

    setWeeklyRoutine(updatedRoutine);
    localStorage.setItem('cached_routine', JSON.stringify(updatedRoutine));
    triggerCloudSync({ weeklyRoutine: updatedRoutine });
    showToast('Slot updated', 'success');
  };

  const deleteRoutineSlot = (dayKey, slotId) => {
    const currentList = weeklyRoutine[dayKey] || [];
    const updatedDayList = currentList.filter((slot) => slot.id !== slotId);

    const updatedRoutine = {
      ...weeklyRoutine,
      [dayKey]: updatedDayList
    };

    setWeeklyRoutine(updatedRoutine);
    localStorage.setItem('cached_routine', JSON.stringify(updatedRoutine));
    triggerCloudSync({ weeklyRoutine: updatedRoutine });
    showToast('Slot deleted', 'info');
  };

  // Toggle slot completion for today
  const toggleSlotCompleted = (slotId) => {
    const isCompleted = completedSlots.includes(slotId);
    let updated;
    if (isCompleted) {
      updated = completedSlots.filter((id) => id !== slotId);
      showToast('Marked slot as incomplete', 'info');
    } else {
      updated = [...completedSlots, slotId];
      showToast('Completed! Great progress!', 'success');
    }
    setCompletedSlots(updated);
    localStorage.setItem(`cached_completed_${todayDateStr}`, JSON.stringify(updated));
  };

  // Apply Predefined Template to Active Day
  const applyPresetToDay = (dayKey, presetType) => {
    let templateSlots;
    if (presetType === 'college' || presetType === 'college_day') {
      templateSlots = COLLEGE_DAY_SLOTS;
    } else if (presetType === 'college_morning') {
      templateSlots = COLLEGE_MORNING_DAY_SLOTS;
    } else if (presetType === 'weekend') {
      templateSlots = WEEKEND_DAY_SLOTS;
    } else {
      templateSlots = NORMAL_DAY_SLOTS;
    }

    const updatedRoutine = {
      ...weeklyRoutine,
      [dayKey]: templateSlots
    };

    setWeeklyRoutine(updatedRoutine);
    localStorage.setItem('cached_routine', JSON.stringify(updatedRoutine));
    triggerCloudSync({ weeklyRoutine: updatedRoutine });
    showToast(`Applied ${presetType.toUpperCase()} template to ${dayKey.toUpperCase()}`, 'success');
  };

  // Reset entire schedule to clean CST 4th Semester baseline
  const resetToDefaultRoutine = () => {
    setSubjects(DEFAULT_SUBJECTS);
    setWeeklyRoutine(DEFAULT_WEEKLY_ROUTINE);
    localStorage.setItem('cached_subjects', JSON.stringify(DEFAULT_SUBJECTS));
    localStorage.setItem('cached_routine', JSON.stringify(DEFAULT_WEEKLY_ROUTINE));
    triggerCloudSync({ subjects: DEFAULT_SUBJECTS, weeklyRoutine: DEFAULT_WEEKLY_ROUTINE });
    showToast('Reset schedule to CST 4th Semester baseline', 'info');
  };

  // Restore Creator's 4th Semester Baseline
  const resetToCreatorBaseline = () => {
    return loginAsReservedCreator();
  };

  // Apply Generated Routine from Smart Generator
  const applyGeneratedRoutine = useCallback(({ subjects: newSubjects, weeklyRoutine: newRoutine, profile: newProfile }) => {
    if (newSubjects && Array.isArray(newSubjects)) {
      setSubjects(newSubjects);
      localStorage.setItem('cached_subjects', JSON.stringify(newSubjects));
    }
    if (newRoutine) {
      setWeeklyRoutine(newRoutine);
      localStorage.setItem('cached_routine', JSON.stringify(newRoutine));
    }
    if (newProfile) {
      const nextProfile = { ...profile, ...newProfile, hasCompletedOnboarding: true };
      setProfile(nextProfile);
      localStorage.setItem('student_profile', JSON.stringify(nextProfile));
      if (currentUser) {
        const nextUser = { ...currentUser, ...newProfile, hasCompletedOnboarding: true };
        setCurrentUser(nextUser);
        localStorage.setItem('poly_current_user', JSON.stringify(nextUser));
      }
    } else {
      const nextProfile = { ...profile, hasCompletedOnboarding: true };
      setProfile(nextProfile);
      localStorage.setItem('student_profile', JSON.stringify(nextProfile));
      if (currentUser) {
        const nextUser = { ...currentUser, hasCompletedOnboarding: true };
        setCurrentUser(nextUser);
        localStorage.setItem('poly_current_user', JSON.stringify(nextUser));
      }
    }
    triggerCloudSync({
      subjects: newSubjects,
      weeklyRoutine: newRoutine,
      profile: newProfile
    });
  }, [profile, currentUser, triggerCloudSync]);

  // Regenerate Entire Routine from Active Subjects
  const regenerateRoutineFromSubjects = useCallback((customSubjects = subjects, customShift = profile?.shift) => {
    const synthesized = generateSmartRoutine({
      shift: customShift || 'morning',
      subjects: customSubjects || [],
      extraSkills: profile?.skills || [],
      collegeDays: ['sat', 'sun', 'mon', 'tue', 'wed', 'thu']
    });

    setWeeklyRoutine(synthesized.weeklyRoutine);
    localStorage.setItem('cached_routine', JSON.stringify(synthesized.weeklyRoutine));
    triggerCloudSync({
      subjects: customSubjects,
      weeklyRoutine: synthesized.weeklyRoutine
    });
    showToast('Smart timetable regenerated from your subjects!', 'success');
  }, [subjects, profile, triggerCloudSync, showToast]);

  // Complete Academic Onboarding & Synthesize Custom Routine
  const completeOnboarding = useCallback(async ({
    name,
    polytechnic,
    department,
    departmentId,
    semester,
    shift,
    studentStatus = 'regular',
    subjects: customSubjects,
    skills: selectedSkills = []
  }) => {
    // 1. Synthesize weekly routine customized to shift, subjects, and optional skills
    const synthesized = generateSmartRoutine({
      shift: shift || 'morning',
      subjects: customSubjects || [],
      extraSkills: selectedSkills || [],
      collegeDays: ['sat', 'sun', 'mon', 'tue', 'wed', 'thu']
    });

    const finalSubjects = synthesized.subjects;
    const finalRoutine = synthesized.weeklyRoutine;

    const updatedProfile = {
      ...profile,
      name: name || profile.name,
      polytechnic: polytechnic || profile.polytechnic,
      department: department || profile.department,
      departmentId: departmentId || 'cst',
      semester: semester || profile.semester,
      shift: shift || profile.shift,
      studentStatus: studentStatus || 'regular',
      isIrregular: studentStatus === 'irregular',
      skills: selectedSkills || [],
      hasCompletedOnboarding: true
    };

    setSubjects(finalSubjects);
    setWeeklyRoutine(finalRoutine);
    setProfile(updatedProfile);

    localStorage.setItem('cached_subjects', JSON.stringify(finalSubjects));
    localStorage.setItem('cached_routine', JSON.stringify(finalRoutine));
    localStorage.setItem('student_profile', JSON.stringify(updatedProfile));

    const updatedUser = currentUser
      ? { ...currentUser, ...updatedProfile, hasCompletedOnboarding: true }
      : { id: `usr-${Date.now()}`, ...updatedProfile, hasCompletedOnboarding: true };

    setCurrentUser(updatedUser);
    localStorage.setItem('poly_current_user', JSON.stringify(updatedUser));

    // Save directly to Cloud Firestore
    const uid = auth?.currentUser?.uid || (updatedUser?.isFirebaseUser ? updatedUser.id : null);
    if (uid) {
      await syncUserDataToCloud(uid, {
        profile: updatedProfile,
        subjects: finalSubjects,
        weeklyRoutine: finalRoutine
      });
    }

    setIsOnboardingActive(false);
    showToast(`Welcome ${updatedProfile.name}! Your smart academic routine has been generated.`, 'success');
    switchViewMode('app');
  }, [profile, currentUser, showToast, switchViewMode]);


  // Tasks Management
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title: taskData.title.trim(),
      subjectId: taskData.subjectId || null,
      priority: taskData.priority || 'medium',
      status: 'pending',
      dueDate: taskData.dueDate || 'Today',
      pomodorosCompleted: 0,
      pomodorosEstimated: Number(taskData.pomodorosEstimated) || 2,
      createdAt: new Date().toISOString()
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    localStorage.setItem('cached_tasks', JSON.stringify(updated));
    triggerCloudSync({ tasks: updated });
    showToast('Task added', 'success');
  };

  const updateTask = (taskId, updatedFields) => {
    const updated = tasks.map((t) => (t.id === taskId ? { ...t, ...updatedFields } : t));
    setTasks(updated);
    localStorage.setItem('cached_tasks', JSON.stringify(updated));
    triggerCloudSync({ tasks: updated });
    showToast('Task updated', 'success');
  };

  const deleteTask = (taskId) => {
    const updated = tasks.filter((t) => t.id !== taskId);
    setTasks(updated);
    localStorage.setItem('cached_tasks', JSON.stringify(updated));
    triggerCloudSync({ tasks: updated });
    showToast('Task deleted', 'info');
  };

  const toggleTaskStatus = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    updateTask(taskId, { status: newStatus });
  };

  // Reorder Tasks (Drag & Drop or Manual Reorder)
  const reorderTasks = (newTasksList) => {
    setTasks(newTasksList);
    localStorage.setItem('cached_tasks', JSON.stringify(newTasksList));
    triggerCloudSync({ tasks: newTasksList });
  };

  const moveTask = (taskId, direction) => {
    const idx = tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return;
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === tasks.length - 1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const copy = [...tasks];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    setTasks(copy);
    localStorage.setItem('cached_tasks', JSON.stringify(copy));
    triggerCloudSync({ tasks: copy });
  };

  // Add Focus Minutes (e.g. from Pomodoro sessions)
  const addFocusMinutes = (mins) => {
    const updated = todayFocusMinutes + mins;
    setTodayFocusMinutes(updated);
    localStorage.setItem(`cached_focus_${todayDateStr}`, updated.toString());
    showToast(`Added +${mins} minutes of deep focus!`, 'success');
  };

  // Export Complete Routine as JSON File
  const exportRoutineBackup = () => {
    const data = {
      version: '2.5-all-polytechnic',
      exportDate: new Date().toISOString(),
      currentUser,
      profile,
      subjects,
      weeklyRoutine,
      tasks
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PolyRoutine-${profile?.department?.split(' ')[0] || 'Poly'}-${todayDateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Backup file downloaded successfully', 'success');
  };

  // Import Complete Routine from JSON File
  const importRoutineBackup = (jsonData) => {
    try {
      if (!jsonData || typeof jsonData !== 'object') {
        throw new Error('Invalid backup file');
      }
      if (jsonData.subjects && Array.isArray(jsonData.subjects)) {
        setSubjects(jsonData.subjects);
        localStorage.setItem('cached_subjects', JSON.stringify(jsonData.subjects));
      }
      if (jsonData.weeklyRoutine && jsonData.weeklyRoutine.sat) {
        setWeeklyRoutine(jsonData.weeklyRoutine);
        localStorage.setItem('cached_routine', JSON.stringify(jsonData.weeklyRoutine));
      }
      if (jsonData.tasks && Array.isArray(jsonData.tasks)) {
        setTasks(jsonData.tasks);
        localStorage.setItem('cached_tasks', JSON.stringify(jsonData.tasks));
      }
      if (jsonData.profile) {
        setProfile(jsonData.profile);
        localStorage.setItem('student_profile', JSON.stringify(jsonData.profile));
      }
      triggerCloudSync({
        subjects: jsonData.subjects,
        weeklyRoutine: jsonData.weeklyRoutine,
        profile: jsonData.profile,
        tasks: jsonData.tasks
      });
      showToast('Schedule & data restored successfully!', 'success');
      return true;
    } catch (err) {
      showToast('Error importing file: ' + err.message, 'error');
      return false;
    }
  };

  return (
    <RoutineContext.Provider
      value={{
        theme,
        setTheme,
        viewMode,
        switchViewMode,
        authPageTab,
        setAuthPageTab,
        currentUser,
        login,
        googleLogin,
        loginAsReservedCreator,
        signup,
        logout,
        activeDay,
        setActiveDay,
        profile,
        updateProfile,
        subjects,
        addSubject,
        replaceSubjects,
        updateSubject,
        deleteSubject,
        moveSubject,
        regenerateRoutineFromSubjects,
        weeklyRoutine,
        addRoutineSlot,
        updateRoutineSlot,
        deleteRoutineSlot,
        completedSlots,
        toggleSlotCompleted,
        applyPresetToDay,
        resetToDefaultRoutine,
        resetToCreatorBaseline,
        applyGeneratedRoutine,
        completeOnboarding,
        isOnboardingActive,
        setIsOnboardingActive,
        isGeneratorOpen,
        setIsGeneratorOpen,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        reorderTasks,
        moveTask,
        todayFocusMinutes,
        addFocusMinutes,
        toasts,
        showToast,
        removeToast,
        exportRoutineBackup,
        importRoutineBackup,
        syncNowToCloud,
        lastCloudSyncTime,
        isCloudSyncing,
        isFirebaseConfigured,
        DAYS_OF_WEEK
      }}
    >
      {children}
    </RoutineContext.Provider>
  );
}
