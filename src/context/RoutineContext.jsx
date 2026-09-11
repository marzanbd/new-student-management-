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
      name: 'Polytechnic Student',
      department: 'Computer Science & Technology (CST)',
      semester: '4th Semester',
      targetGpa: '3.80',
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

  // Persist Profile
  const updateProfile = (updatedFields) => {
    const next = { ...profile, ...updatedFields };
    setProfile(next);
    localStorage.setItem('student_profile', JSON.stringify(next));
    showToast('Profile settings saved', 'success');
  };

  // Persist Subjects
  const addSubject = (newSub) => {
    const item = {
      id: `sub-${Date.now()}`,
      name: newSub.name.trim(),
      code: (newSub.code || 'CST').toUpperCase().trim(),
      color: newSub.color || '#e2e8f0',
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
      version: '2.0-cst4',
      exportDate: new Date().toISOString(),
      profile,
      subjects,
      weeklyRoutine,
      tasks
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PolyRoutine-CST4-Backup-${todayDateStr}.json`;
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
