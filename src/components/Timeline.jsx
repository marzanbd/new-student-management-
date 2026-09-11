import TaskCard from './TaskCard';

export default function Timeline({ routine, activeTaskId, completedTasks, onToggleTask }) {
  if (!routine || routine.length === 0) return <p className="text-muted">No tasks available for this routine.</p>;
  
  return (
    <div className="timeline">
      {routine.map(task => (
        <TaskCard 
          key={task.id}
          task={task}
          isActive={task.id === activeTaskId}
          isDone={completedTasks.includes(task.id)}
          onToggle={onToggleTask}
        />
      ))}
    </div>
  );
}
