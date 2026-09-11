import { useRoutine } from '../context/RoutineContext';
import Header from '../components/Header';
import Timeline from '../components/Timeline';
import { useMemo, useState, useEffect } from 'react';

function timeToMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

export default function Dashboard() {
  const { currentRoutine, completedTasks, toggleTask, dayType, setDayType } = useRoutine();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const activeTaskId = useMemo(() => {
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
    const active = currentRoutine.find(task => {
      const startMins = timeToMinutes(task.start);
      const endMins = timeToMinutes(task.end);
      if (startMins <= endMins) {
        return currentMinutes >= startMins && currentMinutes < endMins;
      } else {
        return currentMinutes >= startMins || currentMinutes < endMins;
      }
    });
    return active ? active.id : null;
  }, [currentRoutine, currentTime]);

  const progress = useMemo(() => {
    if (currentRoutine.length === 0) return 0;
    return Math.round((completedTasks.length / currentRoutine.length) * 100);
  }, [completedTasks, currentRoutine]);

  return (
    <div className="view-container fade-in">
      <div className="day-type-selector">
        <button className={dayType === 'normal' ? 'active' : ''} onClick={() => setDayType('normal')}>Normal</button>
        <button className={dayType === 'college' ? 'active' : ''} onClick={() => setDayType('college')}>College</button>
        <button className={dayType === 'weekend' ? 'active' : ''} onClick={() => setDayType('weekend')}>Weekend</button>
      </div>
      
      <Header dayType={dayType} progress={progress} />
      
      <div className="dashboard-widgets">
        <div className="glass-card stat-card">
          <h3>Progress</h3>
          <div className="stat-value">{progress}%</div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: \\%\ }}></div>
          </div>
        </div>
        <div className="glass-card stat-card">
          <h3>Tasks</h3>
          <div className="stat-value">{completedTasks.length} / {currentRoutine.length}</div>
          <p>Completed today</p>
        </div>
      </div>

      <h2 className="section-title">Today's Timeline</h2>
      <div className="glass-card timeline-container">
        <Timeline 
          routine={currentRoutine} 
          activeTaskId={activeTaskId} 
          completedTasks={completedTasks}
          onToggleTask={toggleTask}
        />
      </div>
    </div>
  );
}
