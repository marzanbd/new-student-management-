import { useState } from 'react';
import { useRoutine } from '../context/RoutineContext';
import { Edit2, Plus, Trash2, Save } from 'lucide-react';

export default function RoutineEditor() {
  const { routines, setRoutines, dayType, setDayType } = useRoutine();
  const [editingTask, setEditingTask] = useState(null);

  const currentRoutine = routines[dayType] || [];

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingTask) return;
    
    setRoutines(prev => {
      const updated = { ...prev };
      const index = updated[dayType].findIndex(t => t.id === editingTask.id);
      if (index >= 0) {
        updated[dayType][index] = editingTask;
      } else {
        updated[dayType].push(editingTask);
      }
      updated[dayType].sort((a, b) => a.start.localeCompare(b.start));
      return updated;
    });
    setEditingTask(null);
  };

  const handleDelete = (id) => {
    if(confirm('Delete this task?')) {
      setRoutines(prev => ({
        ...prev,
        [dayType]: prev[dayType].filter(t => t.id !== id)
      }));
    }
  };

  const addNew = () => {
    setEditingTask({ id: Date.now().toString(), start: '12:00', end: '13:00', title: 'New Task', category: 'study' });
  };

  return (
    <div className="view-container fade-in">
      <div className="header-flex">
        <h2>Routine Editor</h2>
        <button className="btn btn-primary" onClick={addNew}><Plus size={18}/> Add Task</button>
      </div>

      <div className="day-type-selector">
        <button className={dayType === 'normal' ? 'active' : ''} onClick={() => setDayType('normal')}>Normal</button>
        <button className={dayType === 'college' ? 'active' : ''} onClick={() => setDayType('college')}>College</button>
        <button className={dayType === 'weekend' ? 'active' : ''} onClick={() => setDayType('weekend')}>Weekend</button>
      </div>

      {editingTask && (
        <form className="glass-card editor-form" onSubmit={handleUpdate}>
          <h3>{editingTask.id.length > 5 ? 'Add' : 'Edit'} Task</h3>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={editingTask.title} onChange={e => setEditingTask({...editingTask, title: e.target.value})} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Time</label>
              <input type="time" value={editingTask.start} onChange={e => setEditingTask({...editingTask, start: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>End Time</label>
              <input type="time" value={editingTask.end} onChange={e => setEditingTask({...editingTask, end: e.target.value})} required />
            </div>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={editingTask.category} onChange={e => setEditingTask({...editingTask, category: e.target.value})}>
              <option value="study">Study</option>
              <option value="skill">Skill</option>
              <option value="meal">Meal</option>
              <option value="personal">Personal</option>
              <option value="break">Break</option>
              <option value="sleep">Sleep</option>
              <option value="college">College</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setEditingTask(null)}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Save size={18}/> Save</button>
          </div>
        </form>
      )}

      <div className="task-list">
        {currentRoutine.map(task => (
          <div key={task.id} className={`glass-card list-item cat-${task.category}`}>
            <div className="item-info">
              <h4>{task.title}</h4>
              <span className="item-time">{task.start} - {task.end}</span>
            </div>
            <div className="item-actions">
              <button className="icon-btn" onClick={() => setEditingTask(task)}><Edit2 size={18}/></button>
              <button className="icon-btn text-danger" onClick={() => handleDelete(task.id)}><Trash2 size={18}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
