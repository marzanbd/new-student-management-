import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import {
  doc,
  setDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import {
  DEFAULT_SUBJECTS,
  DEFAULT_WEEKLY_ROUTINE,
  DAYS_OF_WEEK,
  COLLEGE_DAY_SLOTS,
  NORMAL_DAY_SLOTS,
  WEEKEND_DAY_SLOTS
} from '../data/defaultData';
import { RoutineContext } from './RoutineContextInstance';

export function RoutineProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Theme: dark / light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('routine_theme') || 'dark';
  });

  // Active Day in Routine View: 'sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'
  const [activeDay, setActiveDay] = useState(() => {
    const dayMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return dayMap[new Date().getDay()] || 'sat';
  });

  // Subjects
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

  // Routine schedule
  const [weeklyRoutine, setWeeklyRoutine] = useState(() => {
    try {
      const cached = localStorage.getItem('cached_routine');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.sat && Array.isArray(parsed.sat) && parsed.sat.length > 0 && parsed.sat[0]?.start) {
          return parsed;
        }
      }
    } catch {
      localStorage.removeItem('cached_routine');
    }
    return DEFAULT_WEEKLY_ROUTINE;
  });

  // Tasks
  const [tasks, setTasks] = useState(() => {
    try {
      const cached = localStorage.getItem('cached_tasks');
      return cached ? JSON.parse(cached) : [];
    } catch {
      localStorage.removeItem('cached_tasks');
      return [];
    }
  });

  // Today completed routine slot IDs
  const todayDateStr = new Date().toISOString().split('T')[0];
  const [completedSlots, setCompletedSlots] = useState(() => {
    try {
      const cached = localStorage.getItem(`cached_completed_${todayDateStr}`);
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });

  // Daily target goal (in focus hours or tasks)
  const [dailyGoal, setDailyGoal] = useState(5);
  const [todayFocusMinutes, setTodayFocusMinutes] = useState(0);

  // Toast notifications
  const [toasts, setToasts] = useState([]);
  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Sync theme to document element
  useEffect(() => {
    localStorage.setItem('routine_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Auth listener & Firestore sync
  useEffect(() => {
    let unsubSubjects = () => {};
    let unsubRoutine = () => {};
    let unsubTasks = () => {};
    let unsubProgress = () => {};
    let unsubSettings = () => {};

    const unsubAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) {
        const uid = currentUser.uid;
        try {
          // 1. Sync / Listen to Subjects
          const subjectsRef = doc(db, 'users', uid, 'data', 'subjects');
          unsubSubjects = onSnapshot(subjectsRef, (docSnap) => {
            if (docSnap.exists() && docSnap.data().list) {
              setSubjects(docSnap.data().list);
              localStorage.setItem('cached_subjects', JSON.stringify(docSnap.data().list));
            } else {
              setDoc(subjectsRef, { list: DEFAULT_SUBJECTS }, { merge: true });
            }
          }, (err) => console.warn('Firestore subjects listener:', err));

          // 2. Sync / Listen to Routine
          const routineRef = doc(db, 'users', uid, 'data', 'routine');
          unsubRoutine = onSnapshot(routineRef, (docSnap) => {
            if (docSnap.exists() && docSnap.data().schedule) {
              setWeeklyRoutine(docSnap.data().schedule);
              localStorage.setItem('cached_routine', JSON.stringify(docSnap.data().schedule));
            } else {
              setDoc(routineRef, { schedule: DEFAULT_WEEKLY_ROUTINE }, { merge: true });
            }
          }, (err) => console.warn('Firestore routine listener:', err));

          // 3. Sync / Listen to Tasks
          const tasksQuery = query(collection(db, 'users', uid, 'tasks'), orderBy('createdAt', 'desc'));
          unsubTasks = onSnapshot(tasksQuery, (querySnap) => {
            const taskList = querySnap.docs.map(d => ({ id: d.id, ...d.data() }));
            setTasks(taskList);
            localStorage.setItem('cached_tasks', JSON.stringify(taskList));
          }, (err) => console.warn('Firestore tasks listener:', err));

          // 4. Sync Today's Completed Slots
          const progressRef = doc(db, 'users', uid, 'progress', todayDateStr);
          unsubProgress = onSnapshot(progressRef, (docSnap) => {
            if (docSnap.exists() && docSnap.data().completed) {
              setCompletedSlots(docSnap.data().completed);
              localStorage.setItem(`cached_completed_${todayDateStr}`, JSON.stringify(docSnap.data().completed));
            }
          }, (err) => console.warn('Firestore progress listener:', err));

          // 5. Settings / Profile (Daily goal)
          const settingsRef = doc(db, 'users', uid, 'data', 'settings');
          unsubSettings = onSnapshot(settingsRef, (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              if (data.dailyGoal) setDailyGoal(data.dailyGoal);
              if (data.theme) setTheme(data.theme);
            }
          }, (err) => console.warn('Firestore settings listener:', err));

        } catch (error) {
          console.error('Error attaching Firestore listeners:', error);
        }
      } else {
        unsubSubjects();
        unsubRoutine();
        unsubTasks();
        unsubProgress();
        unsubSettings();
      }
    });

    return () => {
      unsubAuth();
      unsubSubjects();
      unsubRoutine();
      unsubTasks();
      unsubProgress();
      unsubSettings();
    };
  }, [todayDateStr]);

  // Auth actions
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);
      showToast(`Welcome, ${res.user.displayName || 'Student'}!`, 'success');
      return { success: true };
    } catch (err) {
      console.error('Google Sign In Error:', err);
      showToast(err.message || 'Google sign in failed', 'danger');
      return { success: false, error: err.message };
    }
  };

  const loginWithEmail = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showToast('Logged in successfully!', 'success');
      return { success: true };
    } catch (err) {
      let msg = err.message;
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        msg = 'Invalid email or password.';
      } else if (err.code === 'auth/user-not-found') {
        msg = 'No account found with this email.';
      }
      showToast(msg, 'danger');
      return { success: false, error: msg };
    }
  };

  const signupWithEmail = async (email, password, displayName) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName && cred.user) {
        await updateProfile(cred.user, { displayName });
      }
      showToast('Account created successfully!', 'success');
      return { success: true };
    } catch (err) {
      let msg = err.message;
      if (err.code === 'auth/email-already-in-use') {
        msg = 'This email is already registered. Please log in.';
      } else if (err.code === 'auth/weak-password') {
        msg = 'Password should be at least 6 characters.';
      }
      showToast(msg, 'danger');
      return { success: false, error: msg };
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
      showToast('Logged out successfully', 'info');
    } catch {
      showToast('Error logging out', 'danger');
    }
  };

  // SUBJECT ACTIONS
  const addSubject = async (newSub) => {
    const subjectItem = {
      id: 'sub-' + Date.now(),
      name: newSub.name.trim(),
      code: newSub.code?.trim() || newSub.name.slice(0, 4).toUpperCase(),
      color: newSub.color || '#3b82f6',
      icon: newSub.icon || '📚'
    };

    const updated = [...subjects, subjectItem];
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'subjects'), { list: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore save subject error:', err);
      }
    }
    showToast(`Subject "${subjectItem.name}" added`, 'success');
  };

  const removeSubject = async (subId) => {
    const subToRemove = subjects.find(s => s.id === subId);
    const updated = subjects.filter(s => s.id !== subId);
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'subjects'), { list: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore remove subject error:', err);
      }
    }
    showToast(`Removed "${subToRemove?.name || 'Subject'}"`, 'info');
  };

  const updateSubject = async (updatedSub) => {
    const updated = subjects.map(s => s.id === updatedSub.id ? updatedSub : s);
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'subjects'), { list: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore update subject error:', err);
      }
    }
    showToast(`Updated "${updatedSub.name}"`, 'success');
  };

  // ROUTINE ACTIONS
  const addRoutineSlot = async (dayId, newSlot) => {
    const slot = {
      id: 'slot-' + Date.now(),
      start: newSlot.start || '08:00',
      end: newSlot.end || '09:00',
      title: newSlot.title || 'New Class',
      category: newSlot.category || 'study',
      subjectId: newSlot.subjectId || null
    };

    const daySlots = weeklyRoutine[dayId] ? [...weeklyRoutine[dayId], slot] : [slot];
    daySlots.sort((a, b) => a.start.localeCompare(b.start));

    const updated = {
      ...weeklyRoutine,
      [dayId]: daySlots
    };

    setWeeklyRoutine(updated);
    localStorage.setItem('cached_routine', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'routine'), { schedule: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore add slot error:', err);
      }
    }
    showToast('Routine slot added', 'success');
  };

  const updateRoutineSlot = async (dayId, updatedSlot) => {
    if (!weeklyRoutine[dayId]) return;

    const daySlots = weeklyRoutine[dayId].map(slot =>
      slot.id === updatedSlot.id ? updatedSlot : slot
    );
    daySlots.sort((a, b) => a.start.localeCompare(b.start));

    const updated = {
      ...weeklyRoutine,
      [dayId]: daySlots
    };

    setWeeklyRoutine(updated);
    localStorage.setItem('cached_routine', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'routine'), { schedule: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore update slot error:', err);
      }
    }
    showToast('Slot updated', 'success');
  };

  const deleteRoutineSlot = async (dayId, slotId) => {
    if (!weeklyRoutine[dayId]) return;

    const daySlots = weeklyRoutine[dayId].filter(slot => slot.id !== slotId);
    const updated = {
      ...weeklyRoutine,
      [dayId]: daySlots
    };

    setWeeklyRoutine(updated);
    localStorage.setItem('cached_routine', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'routine'), { schedule: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore delete slot error:', err);
      }
    }
    showToast('Slot deleted', 'info');
  };

  // Toggle routine slot completion for today
  const toggleSlotDone = async (slotId) => {
    const isCompleted = completedSlots.includes(slotId);
    const updated = isCompleted
      ? completedSlots.filter(id => id !== slotId)
      : [...completedSlots, slotId];

    setCompletedSlots(updated);
    localStorage.setItem(`cached_completed_${todayDateStr}`, JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'progress', todayDateStr), {
          completed: updated,
          date: todayDateStr,
          lastUpdated: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.error('Firestore toggle progress error:', err);
      }
    }
  };

  // Apply preset to a specific day (college, normal, weekend)
  const applyDayPreset = async (dayId, presetType) => {
    let slots = NORMAL_DAY_SLOTS;
    if (presetType === 'college') slots = COLLEGE_DAY_SLOTS;
    if (presetType === 'weekend') slots = WEEKEND_DAY_SLOTS;

    const updated = {
      ...weeklyRoutine,
      [dayId]: slots
    };

    setWeeklyRoutine(updated);
    localStorage.setItem('cached_routine', JSON.stringify(updated));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'routine'), { schedule: updated }, { merge: true });
      } catch (err) {
        console.error('Firestore apply preset error:', err);
      }
    }
    showToast(`Applied ${presetType === 'college' ? 'কলেজ-ডে' : presetType === 'weekend' ? 'উইকেন্ড' : 'নরমাল ডে'} to this day`, 'success');
  };

  // Reset/Load user's personal routine & subjects
  const loadPersonalSchedule = async () => {
    setSubjects(DEFAULT_SUBJECTS);
    setWeeklyRoutine(DEFAULT_WEEKLY_ROUTINE);
    localStorage.setItem('cached_subjects', JSON.stringify(DEFAULT_SUBJECTS));
    localStorage.setItem('cached_routine', JSON.stringify(DEFAULT_WEEKLY_ROUTINE));

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'subjects'), { list: DEFAULT_SUBJECTS });
        await setDoc(doc(db, 'users', user.uid, 'data', 'routine'), { schedule: DEFAULT_WEEKLY_ROUTINE });
      } catch (err) {
        console.error('Firestore personal schedule save error:', err);
      }
    }
    showToast('আপনার পার্সোনাল রুটিন ও বিষয়সমূহ সফলভাবে লোড হয়েছে!', 'success');
  };

  // Reset entire routine to defaults
  const resetToDefaultRoutine = async () => {
    if (window.confirm('আপনার পার্সোনাল রুটিন ও ৮টি বিষয়ে রিসেট করবেন?')) {
      await loadPersonalSchedule();
    }
  };

  // TASK ACTIONS
  const addTask = async (newTask) => {
    const taskData = {
      title: newTask.title.trim(),
      subjectId: newTask.subjectId || null,
      subjectName: newTask.subjectName || 'General',
      priority: newTask.priority || 'Medium',
      dueDate: newTask.dueDate || '',
      status: 'Pending',
      timeSpent: 0,
      notes: newTask.notes || '',
      createdAt: new Date().toISOString()
    };

    if (user) {
      try {
        await addDoc(collection(db, 'users', user.uid, 'tasks'), taskData);
      } catch (err) {
        console.error('Firestore add task error:', err);
      }
    } else {
      const localTask = { id: 'task-' + Date.now(), ...taskData };
      const updated = [localTask, ...tasks];
      setTasks(updated);
      localStorage.setItem('cached_tasks', JSON.stringify(updated));
    }
    showToast('Task added', 'success');
  };

  const updateTask = async (taskId, updates) => {
    if (user) {
      try {
        await updateDoc(doc(db, 'users', user.uid, 'tasks', taskId), updates);
      } catch (err) {
        console.error('Firestore update task error:', err);
      }
    } else {
      const updated = tasks.map(t => t.id === taskId ? { ...t, ...updates } : t);
      setTasks(updated);
      localStorage.setItem('cached_tasks', JSON.stringify(updated));
    }
  };

  const deleteTask = async (taskId) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'tasks', taskId));
      } catch (err) {
        console.error('Firestore delete task error:', err);
      }
    } else {
      const updated = tasks.filter(t => t.id !== taskId);
      setTasks(updated);
      localStorage.setItem('cached_tasks', JSON.stringify(updated));
    }
    showToast('Task deleted', 'info');
  };

  // Pomodoro timer logging
  const logPomodoroTime = async (taskId, minutesToAdd) => {
    setTodayFocusMinutes(prev => prev + minutesToAdd);
    if (taskId) {
      const currentTask = tasks.find(t => t.id === taskId);
      const newMinutes = (currentTask?.timeSpent || 0) + minutesToAdd;
      await updateTask(taskId, {
        timeSpent: newMinutes,
        status: currentTask?.status === 'Pending' ? 'In Progress' : currentTask?.status
      });
    }
    showToast(`Focused for ${minutesToAdd} minutes! Keep it up! 🎯`, 'success');
  };

  const saveDailyGoal = async (newGoal) => {
    setDailyGoal(newGoal);
    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'data', 'settings'), { dailyGoal: newGoal }, { merge: true });
      } catch (err) {
        console.error('Firestore save goal error:', err);
      }
    }
    showToast(`Daily goal updated to ${newGoal} tasks`, 'success');
  };

  return (
    <RoutineContext.Provider value={{
      user,
      authLoading,
      loginWithGoogle,
      loginWithEmail,
      signupWithEmail,
      logoutUser,

      theme,
      setTheme,

      activeDay,
      setActiveDay,
      DAYS_OF_WEEK,

      subjects,
      addSubject,
      removeSubject,
      updateSubject,

      weeklyRoutine,
      addRoutineSlot,
      updateRoutineSlot,
      deleteRoutineSlot,
      resetToDefaultRoutine,
      applyDayPreset,
      loadPersonalSchedule,

      completedSlots,
      toggleSlotDone,

      tasks,
      addTask,
      updateTask,
      deleteTask,
      logPomodoroTime,

      dailyGoal,
      saveDailyGoal,
      todayFocusMinutes,

      toasts,
      showToast
    }}>
      {children}
    </RoutineContext.Provider>
  );
}
