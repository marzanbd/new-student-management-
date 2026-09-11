import { useState, useEffect, useCallback } from 'react';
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
  // Theme: dark / light
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('routine_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Current View: 'landing' (public homepage) or 'app' (workstation dashboard)
  const [viewMode, setViewMode] = useState(() => {
    try {
      const saved = localStorage.getItem('poly_view_mode');
      return saved || 'app'; // Default to app for instant usability, with 1-click home toggle
    } catch {
      return 'app';
    }
  });

  // Authentication & Current User
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('poly_current_user');
      if (saved) return JSON.parse(saved);
    } catch {
      localStorage.removeItem('poly_current_user');
    }
    // Default Demo Student Account
    return {
      id: 'usr-demo-01',
      name: 'John Smith',
      email: 'student@polyroutine.com',
      department: 'Computer Science & Technology (CST)',
      semester: '4th Semester',
      polytechnic: 'Dhaka Polytechnic Institute',
      targetGpa: '3.85',
      avatar: null,
      isDemo: true
    };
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
        title: 'Solve Math 2 Calculus Exercise 3.2',
        subjectId: 'sub-1',
        priority: 'urgent',
        status: 'pending',
        dueDate: 'Today',
        pomodorosCompleted: 1,
        pomodorosEstimated: 3
      },
      {
        id: 'task-init-2',
        title: 'Practice Java OOP: Polymorphism & Interfaces',
        subjectId: 'sub-2',
        priority: 'high',
        status: 'pending',
        dueDate: 'Tomorrow',
        pomodorosCompleted: 0,
        pomodorosEstimated: 2
      },
      {
        id: 'task-init-3',
        title: 'Configure n8n Webhook Workflow for Study Notes',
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

  // Persist ViewMode
  const switchViewMode = useCallback((mode) => {
    setViewMode(mode);
    localStorage.setItem('poly_view_mode', mode);
  }, []);

  const demoLogin = useCallback(() => {
    const demoUser = {
      id: 'usr-demo-01',
      name: 'John Smith',
      email: 'student@polyroutine.com',
      department: 'Computer Science & Technology (CST)',
      semester: '4th Semester',
      polytechnic: 'Dhaka Polytechnic Institute',
      targetGpa: '3.85',
      avatar: null,
      isDemo: true
    };
    setCurrentUser(demoUser);
    localStorage.setItem('poly_current_user', JSON.stringify(demoUser));
    showToast('Logged in as Demo Student', 'success');
    switchViewMode('app');
    return true;
  }, [showToast, switchViewMode]);

  // Auth Operations
  const login = useCallback((email, password) => {
    if (!email || !password) {
      showToast('Please enter both email and password', 'error');
      return false;
    }
    // Check registered accounts in localStorage
    try {
      const accounts = JSON.parse(localStorage.getItem('poly_registered_accounts') || '[]');
      const found = accounts.find((a) => a.email.toLowerCase() === email.toLowerCase().trim());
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
          showToast('Incorrect password', 'error');
          return false;
        }
      }
    } catch {
      // ignore
    }

    // Default Demo check
    if (email.toLowerCase().includes('student') || email.toLowerCase().includes('demo')) {
      return demoLogin();
    }

    // Allow instant login with custom credentials
    const ts = Date.now();
    const newUser = {
      id: `usr-${ts}`,
      name: email.split('@')[0],
      email: email.trim(),
      department: profile.department,
      semester: profile.semester,
      polytechnic: profile.polytechnic,
      targetGpa: profile.targetGpa,
      avatar: null
    };
    setCurrentUser(newUser);
    localStorage.setItem('poly_current_user', JSON.stringify(newUser));
    showToast(`Signed in as ${newUser.name}`, 'success');
    switchViewMode('app');
    return true;
  }, [demoLogin, profile, showToast, switchViewMode]);

  const googleLogin = useCallback(() => {
    const ts = Date.now();
    const googleUser = {
      id: 'usr-google-' + ts,
      name: 'Google Student',
      email: 'student.poly@gmail.com',
      department: profile.department,
      semester: profile.semester,
      polytechnic: profile.polytechnic,
      targetGpa: '3.90',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      isGoogle: true
    };
    setCurrentUser(googleUser);
    localStorage.setItem('poly_current_user', JSON.stringify(googleUser));
    showToast('Signed in via Google account', 'success');
    switchViewMode('app');
    return true;
  }, [profile, showToast, switchViewMode]);

  const signup = useCallback((userData) => {
    const ts = Date.now();
    const newUser = {
      id: `usr-${ts}`,
      name: userData.name.trim(),
      email: userData.email.trim(),
      department: userData.department || 'Computer Science & Technology (CST)',
      semester: userData.semester || '4th Semester',
      polytechnic: userData.polytechnic || 'Polytechnic Institute',
      targetGpa: userData.targetGpa || '3.80',
      password: userData.password,
      createdAt: new Date().toISOString()
    };

    try {
      const accounts = JSON.parse(localStorage.getItem('poly_registered_accounts') || '[]');
      accounts.push(newUser);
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

    showToast(`Account created! Welcome, ${newUser.name}!`, 'success');
    switchViewMode('app');
    return true;
  }, [showToast, switchViewMode]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('poly_current_user');
    showToast('Signed out successfully', 'info');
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
    showToast('Profile settings saved', 'success');
  };

  // Persist Subjects
  const addSubject = (newSub) => {
    const item = {
      id: `sub-${Date.now()}`,
      name: newSub.name.trim(),
      code: (newSub.code || 'CST').toUpperCase().trim(),
      color: newSub.color || '#ffffff',
      icon: newSub.icon || '📖'
    };
    const updated = [...subjects, item];
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    showToast(`Subject "${item.name}" created`, 'success');
  };

  const updateSubject = (id, updatedFields) => {
    const updated = subjects.map((sub) => (sub.id === id ? { ...sub, ...updatedFields } : sub));
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    showToast('Subject updated successfully', 'success');
  };

  const deleteSubject = (id) => {
    const updated = subjects.filter((sub) => sub.id !== id);
    setSubjects(updated);
    localStorage.setItem('cached_subjects', JSON.stringify(updated));
    showToast('Subject removed', 'info');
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
    if (presetType === 'college') {
      templateSlots = COLLEGE_DAY_SLOTS;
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
    showToast(`Applied ${presetType.toUpperCase()} template to ${dayKey.toUpperCase()}`, 'success');
  };

  // Reset entire schedule to clean CST 4th Semester default
  const resetToDefaultRoutine = () => {
    setSubjects(DEFAULT_SUBJECTS);
    setWeeklyRoutine(DEFAULT_WEEKLY_ROUTINE);
    localStorage.setItem('cached_subjects', JSON.stringify(DEFAULT_SUBJECTS));
    localStorage.setItem('cached_routine', JSON.stringify(DEFAULT_WEEKLY_ROUTINE));
    showToast('Reset schedule to CST 4th Semester baseline', 'info');
  };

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
    showToast('Task added', 'success');
  };

  const updateTask = (taskId, updatedFields) => {
    const updated = tasks.map((t) => (t.id === taskId ? { ...t, ...updatedFields } : t));
    setTasks(updated);
    localStorage.setItem('cached_tasks', JSON.stringify(updated));
    showToast('Task updated', 'success');
  };

  const deleteTask = (taskId) => {
    const updated = tasks.filter((t) => t.id !== taskId);
    setTasks(updated);
    localStorage.setItem('cached_tasks', JSON.stringify(updated));
    showToast('Task deleted', 'info');
  };

  const toggleTaskStatus = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    updateTask(taskId, { status: newStatus });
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
      version: '2.0-polytechnic',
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
    a.download = `PolyRoutine-Backup-${todayDateStr}.json`;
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
        currentUser,
        login,
        demoLogin,
        googleLogin,
        signup,
        logout,
        activeDay,
        setActiveDay,
        profile,
        updateProfile,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        weeklyRoutine,
        addRoutineSlot,
        updateRoutineSlot,
        deleteRoutineSlot,
        completedSlots,
        toggleSlotCompleted,
        applyPresetToDay,
        resetToDefaultRoutine,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        todayFocusMinutes,
        addFocusMinutes,
        toasts,
        showToast,
        removeToast,
        exportRoutineBackup,
        importRoutineBackup,
        DAYS_OF_WEEK
      }}
    >
      {children}
    </RoutineContext.Provider>
  );
}
