import { useState, useMemo, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { Plus, Trash2, Edit2, RotateCcw, X } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/defaultData';
import { getDepartmentById } from '../data/departments';
import { DUSK_EASE } from '../utils/motion';
import type { RoutineSlot, SlotCategory } from '../types/routine';

export default function RoutineEditor() {
  const {
    profile,
    weeklyRoutine,
    addRoutineSlot,
    updateRoutineSlot,
    deleteRoutineSlot,
    applyPresetToDay,
    resetToDefaultRoutine,
    subjects,
    activeDay,
    setActiveDay,
    DAYS_OF_WEEK
  } = useRoutine();

  const dept = getDepartmentById(profile.departmentId);
  const shiftHours = profile.shift === '1st' ? '08:00 to 13:15' : '13:30 to 18:00';

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);

  const [slotTitle, setSlotTitle] = useState('');
  const [slotStart, setSlotStart] = useState('08:00');
  const [slotEnd, setSlotEnd] = useState('09:00');
  const [slotCategory, setSlotCategory] = useState<SlotCategory>('study');
  const [slotSubjectId, setSlotSubjectId] = useState('');

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const currentSlots = useMemo(() => {
    const raw = weeklyRoutine[activeDay] || [];
    return [...raw].sort((a, b) => (a.start || '00:00').localeCompare(b.start || '00:00'));
  }, [weeklyRoutine, activeDay]);

  const activeDayObj = DAYS_OF_WEEK.find((d) => d.id === activeDay);

  const handleOpenAdd = () => {
    setEditingSlotId(null);
    setSlotTitle('');
    setSlotStart('09:00');
    setSlotEnd('10:00');
    setSlotCategory('study');
    setSlotSubjectId(subjects[0]?.id || '');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (slot: RoutineSlot) => {
    setEditingSlotId(slot.id);
    setSlotTitle(slot.title);
    setSlotStart(slot.start);
    setSlotEnd(slot.end);
    setSlotCategory(slot.category || 'study');
    setSlotSubjectId(slot.subjectId || '');
    setIsModalOpen(true);
  };

  const handleSubmitModal = (e: FormEvent) => {
    e.preventDefault();
    if (!slotTitle.trim() || !slotStart || !slotEnd) return;

    const payload = {
      title: slotTitle.trim(),
      start: slotStart,
      end: slotEnd,
      category: slotCategory,
      subjectId: slotSubjectId || null
    };

    if (editingSlotId) {
      updateRoutineSlot(activeDay, editingSlotId, payload);
    } else {
      addRoutineSlot(activeDay, payload);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Day Selector */}
      <section className="dusk-panel p-5 sm:p-6 space-y-5" aria-labelledby="routine-editor-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 id="routine-editor-heading" className="text-2xl font-display font-medium text-ink">
              Schedule and timetable editor
            </h1>
            <p className="text-xs text-muted mt-1">
              Customize daily blocks or apply {dept.shortCode} {profile.semester} ({profile.shift} Shift) presets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenAdd}
              className="dusk-btn dusk-btn--primary dusk-btn--app"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add time slot</span>
            </button>

            <button
              type="button"
              disabled={Boolean(profile.profileLocked)}
              onClick={() => resetToDefaultRoutine(profile.departmentId, profile.shift)}
              className="dusk-btn dusk-btn--app"
              title={
                profile.profileLocked
                  ? 'Unlock academic track in Settings to reset baseline'
                  : `Reset entire schedule to ${dept.shortCode} ${profile.shift} Shift baseline`
              }
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset baseline</span>
            </button>
          </div>
        </div>

        {/* 7-Day Sliding Pill Strip */}
        <motion.div
          layoutScroll
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-rule pt-4"
          role="tablist"
          aria-label="Days of the week"
        >
          {DAYS_OF_WEEK.map((day) => {
            const isActive = activeDay === day.id;
            const slotCount = (weeklyRoutine[day.id] || []).length;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDay(day.id)}
                className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium bg-transparent border cursor-pointer shrink-0 transition-colors whitespace-nowrap ${isActive
                  ? 'text-accent-ink border-transparent'
                  : 'text-muted border-rule hover:text-ink'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="editorDayPill"
                    transition={{ duration: 0.24, ease: DUSK_EASE }}
                    className="absolute inset-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 num">
                  {day.name} ({slotCount})
                </span>
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* Self-explanatory Preset Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 sm:px-5 py-4 rounded-card border border-rule bg-paper-2">
        <div className="text-xs text-ink-2">
          Apply {dept.shortCode} preset to <strong className="font-medium text-ink">{activeDayObj?.name}</strong> (College: {profile.shift} Shift {shiftHours}, Normal: self-paced, Weekend: lab sprint):
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => applyPresetToDay(activeDay, 'college')}
            className="dusk-btn dusk-btn--app whitespace-nowrap"
          >
            College day
          </button>
          <button
            type="button"
            onClick={() => applyPresetToDay(activeDay, 'normal')}
            className="dusk-btn dusk-btn--app whitespace-nowrap"
          >
            Normal study day
          </button>
          <button
            type="button"
            onClick={() => applyPresetToDay(activeDay, 'weekend')}
            className="dusk-btn dusk-btn--app whitespace-nowrap"
          >
            Weekend sprint
          </button>
        </div>
      </div>

      {/* Slots Ledger */}
      {currentSlots.length === 0 ? (
        <div className="dusk-panel p-10 text-center space-y-3">
          <p className="text-sm font-medium text-ink">
            No schedule slots set for {activeDayObj?.name}.
          </p>
          <p className="text-xs text-muted">
            Add a custom block or apply one of the presets above.
          </p>
          <div>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="dusk-btn dusk-btn--primary dusk-btn--app"
            >
              Add time slot
            </button>
          </div>
        </div>
      ) : (
        <div className="dusk-panel divide-y divide-rule overflow-hidden">
          {currentSlots.map((slot) => {
            const subject = subjects.find((s) => s.id === slot.subjectId);
            return (
              <div
                key={slot.id}
                className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-paper-3/60 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-sm font-medium text-ink">{slot.title}</span>
                    {subject && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-paper-3 text-ink-2 border border-rule">
                        {subject.code}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 text-xs text-muted mt-0.5 num">
                    <span>
                      {slot.start} to {slot.end}
                    </span>
                    <span>{CATEGORY_LABELS[slot.category]}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(slot)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink hover:border-accent cursor-pointer transition-colors"
                    aria-label={`Edit ${slot.title}`}
                    title="Edit slot"
                  >
                    <Edit2 size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRoutineSlot(activeDay, slot.id)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-muted hover:text-error hover:border-error cursor-pointer transition-colors"
                    aria-label={`Delete ${slot.title}`}
                    title="Delete slot"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Slot Modal */}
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
              aria-labelledby="slot-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: DUSK_EASE }}
              className="dusk-panel w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
                <h2 id="slot-modal-title" className="text-lg font-display font-medium text-ink">
                  {editingSlotId ? 'Edit schedule slot' : `Add slot to ${activeDayObj?.name}`}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink cursor-pointer"
                  aria-label="Close slot dialog"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmitModal} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="slot-title" className="block text-xs text-ink-2">
                    Activity title (required)
                  </label>
                  <input
                    id="slot-title"
                    name="slotTitle"
                    type="text"
                    required
                    aria-required="true"
                    placeholder={`${subjects[0]?.name || 'Core subject'} practice`}
                    value={slotTitle}
                    onChange={(e) => setSlotTitle(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="slot-start" className="block text-xs text-ink-2">
                      Start time
                    </label>
                    <input
                      id="slot-start"
                      name="slotStart"
                      type="time"
                      required
                      value={slotStart}
                      onChange={(e) => setSlotStart(e.target.value)}
                      className="dusk-input num"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="slot-end" className="block text-xs text-ink-2">
                      End time
                    </label>
                    <input
                      id="slot-end"
                      name="slotEnd"
                      type="time"
                      required
                      value={slotEnd}
                      onChange={(e) => setSlotEnd(e.target.value)}
                      className="dusk-input num"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="slot-category" className="block text-xs text-ink-2">
                      Category
                    </label>
                    <select
                      id="slot-category"
                      name="slotCategory"
                      value={slotCategory}
                      onChange={(e) => setSlotCategory(e.target.value as SlotCategory)}
                      className="dusk-input"
                    >
                      <option value="study">Academic study</option>
                      <option value="skill">Practical skill</option>
                      <option value="college">College and lab</option>
                      <option value="commute">Transit buffer</option>
                      <option value="meal">Meal</option>
                      <option value="break">Rest break</option>
                      <option value="personal">Personal routine</option>
                      <option value="sleep">Sleep</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="slot-subject" className="block text-xs text-ink-2">
                      Subject
                    </label>
                    <select
                      id="slot-subject"
                      name="slotSubjectId"
                      value={slotSubjectId}
                      onChange={(e) => setSlotSubjectId(e.target.value)}
                      className="dusk-input"
                    >
                      <option value="">General (none)</option>
                      {subjects.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.code}: {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>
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
                    {editingSlotId ? 'Save changes' : 'Add to schedule'}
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
