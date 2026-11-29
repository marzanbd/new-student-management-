import { useState, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { getDepartmentById } from '../data/departments';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';
import type { Subject } from '../types/routine';

export default function SubjectsManager() {
  const { subjects, addSubject, updateSubject, deleteSubject, weeklyRoutine, profile } = useRoutine();
  const dept = getDepartmentById(profile.departmentId);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [topics, setTopics] = useState('');

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setCode('');
    setTopics('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub: Subject) => {
    setEditingId(sub.id);
    setName(sub.name);
    setCode(sub.code);
    setTopics(sub.topics || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editingId) {
      updateSubject(editingId, {
        name: name.trim(),
        code: code.trim(),
        topics: topics.trim()
      });
    } else {
      addSubject({
        name: name.trim(),
        code: code.trim(),
        color: 'periwinkle',
        topics: topics.trim()
      });
    }
    setIsModalOpen(false);
  };

  const getSubjectStats = (subjectId: string) => {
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
      <section
        className="dusk-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        aria-labelledby="subjects-heading"
      >
        <div>
          <h1 id="subjects-heading" className="text-2xl font-display font-medium text-ink">
            Semester subjects
          </h1>
          <p className="text-xs text-muted mt-1">
            {dept.shortCode} (BTEB {dept.btebCode}): {profile.department}, {profile.semester} ({subjects.length} courses)
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="dusk-btn dusk-btn--primary dusk-btn--app self-start sm:self-auto"
        >
          <Plus size={14} aria-hidden="true" />
          <span>Add subject</span>
        </button>
      </section>

      {subjects.length === 0 ? (
        <div className="dusk-panel p-10 text-center space-y-3">
          <p className="text-sm font-medium text-ink">No subjects configured yet.</p>
          <p className="text-xs text-muted">
            Add your semester courses so you can link daily timetable slots and study tasks.
          </p>
          <div>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="dusk-btn dusk-btn--primary dusk-btn--app"
            >
              Add subject
            </button>
          </div>
        </div>
      ) : (
        <div className="dusk-panel divide-y divide-rule overflow-hidden">
          {subjects.map((sub) => {
            const weeklySlots = getSubjectStats(sub.id);
            const monogram = sub.code.slice(0, 2);

            return (
              <div
                key={sub.id}
                className="px-3.5 sm:px-5 py-4 flex items-center justify-between gap-3 sm:gap-4 hover:bg-paper-3/60 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 rounded-full bg-paper-3 border border-rule text-xs font-medium text-ink inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {monogram}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-ink truncate">{sub.name}</div>
                    {sub.topics && (
                      <div className="text-xs text-ink-2 truncate mt-0.5">{sub.topics}</div>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 text-xs text-muted mt-0.5 num">
                      <span>{sub.code}</span>
                      <span>{weeklySlots} sessions / week</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(sub)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink hover:border-accent cursor-pointer transition-colors"
                    aria-label={`Edit ${sub.name}`}
                    title="Edit subject"
                  >
                    <Edit2 size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSubject(sub.id)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-muted hover:text-error hover:border-error cursor-pointer transition-colors"
                    aria-label={`Delete ${sub.name}`}
                    title="Delete subject"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Subject Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="subject-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: DUSK_EASE }}
              className="dusk-panel w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
                <h2 id="subject-modal-title" className="text-lg font-display font-medium text-ink">
                  {editingId ? 'Edit subject' : 'Add new subject'}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink cursor-pointer"
                  aria-label="Close subject dialog"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="subject-name" className="block text-xs text-ink-2">
                    Subject name (required)
                  </label>
                  <input
                    id="subject-name"
                    name="subjectName"
                    type="text"
                    required
                    aria-required="true"
                    placeholder={dept.subjects[0]?.name || 'Engineering Mathematics'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject-code" className="block text-xs text-ink-2">
                    Course code (required)
                  </label>
                  <input
                    id="subject-code"
                    name="subjectCode"
                    type="text"
                    required
                    aria-required="true"
                    placeholder={`${dept.btebCode}41 or ${dept.shortCode}`}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject-topics" className="block text-xs text-ink-2">
                    Key syllabus topics (optional)
                  </label>
                  <input
                    id="subject-topics"
                    name="subjectTopics"
                    type="text"
                    placeholder="Lectures, lab exercises, and midterm units"
                    value={topics}
                    onChange={(e) => setTopics(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-rule">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="dusk-btn dusk-btn--app"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="dusk-btn dusk-btn--primary dusk-btn--app">
                    {editingId ? 'Save changes' : 'Create subject'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
