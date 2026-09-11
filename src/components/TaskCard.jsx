import { CheckCircle2, Circle } from 'lucide-react';

export default function TaskCard({ task, isActive, isDone, onToggle }) {
  return (
    <div className={	ask-card-wrapper  } onClick={() => onToggle(task.id)}>
      <div className="task-time-col">
        <span className="task-time">{task.start}</span>
      </div>
      <div className="task-node">
        <div className="task-dot"></div>
      </div>
      <div className="task-card">
        <div className={	ask-category-icon cat-}>
          {task.title.charAt(0)}
        </div>
        <div className="task-content">
          <h4 className="task-title">{task.title}</h4>
          <span className="task-time-mobile">{task.start} - {task.end}</span>
        </div>
        <div className="checkbox-container">
          {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} />}
        </div>
      </div>
    </div>
  );
}
