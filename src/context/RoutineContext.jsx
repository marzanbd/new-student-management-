import { createContext, useContext, useState, useEffect } from 'react';
import { normalDay, collegeDay, weekendDay } from '../data/routine';

const RoutineContext = createContext();

export function RoutineProvider({ children }) {
  const [routines, setRoutines] = useState(() => {
    const saved = localStorage.getItem('userRoutines');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      normal: normalDay,
      college: collegeDay,
      weekend: weekendDay
    };
  });

  const [dayType, setDayType] = useState(() => {
    return localStorage.getItem('preferredDayType') || 'normal';
  });

  const [completedTasks, setCompletedTasks] = useState(() => {
    const savedDate = localStorage.getItem('routineDate');
    const todayStr = new Date().toDateString();
    
    if (savedDate === todayStr) {
      return JSON.parse(localStorage.getItem('completedTasks') || '[]');
    } else {
      localStorage.setItem('routineDate', todayStr);
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('userSubjects');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Java Programming', color: '#3b82f6' },
      { id: '2', name: 'DSA', color: '#10b981' }
    ];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('userRoutines', JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem('preferredDayType', dayType);
  }, [dayType]);

  useEffect(() => {
    localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
  }, [completedTasks]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('userProfile', JSON.stringify(user));
    } else {
      localStorage.removeItem('userProfile');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('userSubjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTask = (id) => {
    setCompletedTasks(prev => {
      if (prev.includes(id)) {
        return prev.filter(t => t !== id);
      }
      return [...prev, id];
    });
  };

  const currentRoutine = routines[dayType] || [];

  return (
    <RoutineContext.Provider value={{
      routines, setRoutines, dayType, setDayType, completedTasks, toggleTask,
      currentRoutine, user, setUser, subjects, setSubjects, theme, setTheme
    }}>
      {children}
    </RoutineContext.Provider>
  );
}

export function useRoutine() {
  return useContext(RoutineContext);
}
