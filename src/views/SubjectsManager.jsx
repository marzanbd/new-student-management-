import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import { Plus, Trash2, Edit2, Clock, Sparkles, ChevronUp, ChevronDown } from 'lucide-react';

export default function SubjectsManager() {
  const {
    subjects,
    addSubject,
    updateSubject,
    deleteSubject,
    moveSubject,
    regenerateRoutineFromSubjects,
    weeklyRoutine,
    profile
  } = useRoutine();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [icon, setIcon] = useState('📖');
  const [isReferred, setIsReferred] = useState(false);

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setCode('');
    setColor('#ffffff');
    setIcon('📖');
    setIsReferred(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub) => {
    setEditingId(sub.id);
    setName(sub.name);
    setCode(sub.code);
    setColor(sub.color || '#ffffff');
    setIcon(sub.icon || '📖');
    setIsReferred(Boolean(sub.isReferred));
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      code: code.trim() || name.trim().slice(0, 4).toUpperCase(),
      color,
      icon,
      isReferred
    };

    if (editingId) {
      updateSubject(editingId, payload);
    } else {
      addSubject(payload);
    }
    setIsModalOpen(false);
  };

  // Calculate total weekly hours per subject
  const getSubjectStats = (subjectId) => {
    let slotCount = 0;
    Object.values(weeklyRoutine).forEach((daySlots) => {
      if (Array.isArray(daySlots)) {
        slotCount += daySlots.filter((s) => s.subjectId === subjectId).length;
      }
    });
    return slotCount;
  };

  return (
    <div className="space-y-6">
      <div className="clean-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[var(--text-main)]">
            {profile?.department || 'Curriculum'} • {profile?.semester || 'Semester'} Subjects
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Manage your academic courses, adjust subject order, and auto-generate weekly period allocations
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => regenerateRoutineFromSubjects(subjects, profile?.shift)}
            className="btn-primary text-xs py-2 px-3.5 flex items-center gap-2 shadow-xs cursor-pointer"
            title="Auto-generate complete weekly timetable using all active subjects"
          >
            <Sparkles size={14} />
            <span>Auto-Generate Routine</span>
          </button>

          <button
            onClick={handleOpenAdd}
            className="btn-secondary text-xs py-2 px-3"
          >
            <Plus size={14} />
            <span>Add Subject</span>
          </button>
        </div>
      </div>

      {/* Grid of Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((sub, idx) => {
          const weeklySlots = getSubjectStats(sub.id);

          return (
            <div
              key={sub.id}
              className="clean-card p-4 flex flex-col justify-between space-y-4 hover:border-white/20 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="pill-code text-xs px-2 py-0.5">
                      {sub.code}
                    </span>
                    {sub.isReferred && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 font-bold border border-rose-500/30">
                        ⚠️ Referred
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveSubject(sub.id, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      title="Move subject up"
                    >
                      <ChevronUp size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSubject(sub.id, 'down')}
                      disabled={idx === subjects.length - 1}
                      className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      title="Move subject down"
                    >
                      <ChevronDown size={13} />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(sub)}
                      className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors cursor-pointer"
                      title="Edit subject"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => deleteSubject(sub.id)}
                      className="p-1.5 rounded text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete subject"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug">
                  {sub.name}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--surface-border)] text-xs text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} />
                  <span>{weeklySlots} sessions / week</span>
                </span>
                <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                  {profile?.department?.split(' ')[0] || 'Poly'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="clean-card w-full max-w-md p-6 space-y-4 shadow-2xl bg-[var(--surface-card)]">
            <h3 className="text-base font-bold text-[var(--text-main)]">
              {editingId ? 'Edit Subject' : 'Add New Subject'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1">
                  Subject Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Java Programming"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-minimal w-full"
                />
              </div>

              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1">
                  Course Code / Short Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 66641 or JAVA"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="input-minimal w-full font-mono"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[var(--text-muted)]">
                  <input
                    type="checkbox"
                    checked={isReferred}
                    onChange={(e) => setIsReferred(e.target.checked)}
                    className="rounded border-[var(--surface-border)] text-rose-500 focus:ring-rose-500 w-3.5 h-3.5"
                  />
                  <span>⚠️ Mark as Referred Subject</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--surface-border)]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {editingId ? 'Save Changes' : 'Create Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
