import { useState } from 'react';
import { useRoutine } from '../context/RoutineContext';
import { BookOpen, Plus, Trash2 } from 'lucide-react';

export default function SubjectsManager() {
  const { subjects, setSubjects } = useRoutine();
  const [newSub, setNewSub] = useState('');
  const [color, setColor] = useState('#3b82f6');

  const addSubject = (e) => {
    e.preventDefault();
    if (!newSub.trim()) return;
    setSubjects(prev => [...prev, { id: Date.now().toString(), name: newSub, color }]);
    setNewSub('');
  };

  const removeSubject = (id) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="view-container fade-in">
      <div className="header-flex">
        <h2>Subjects</h2>
      </div>

      <form className="glass-card flex-form" onSubmit={addSubject}>
        <input type="text" placeholder="Subject Name" value={newSub} onChange={e => setNewSub(e.target.value)} required />
        <input type="color" value={color} onChange={e => setColor(e.target.value)} title="Choose subject color" />
        <button type="submit" className="btn btn-primary"><Plus size={18}/> Add</button>
      </form>

      <div className="subjects-grid">
        {subjects.map(sub => (
          <div key={sub.id} className="subject-card glass-card" style={{ borderLeft: `4px solid ${sub.color}` }}>
            <div className="sub-info">
              <BookOpen size={20} color={sub.color} />
              <h4>{sub.name}</h4>
            </div>
            <button className="icon-btn text-danger" onClick={() => removeSubject(sub.id)}><Trash2 size={18}/></button>
          </div>
        ))}
        {subjects.length === 0 && <p className="text-muted">No subjects added yet.</p>}
      </div>
    </div>
  );
}
