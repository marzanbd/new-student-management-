import { useState, useMemo } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Plus,
  Trash2,
  Edit2,
  Clock,
  RotateCcw,
  Sparkles,
  School,
  Coffee,
  Code
} from 'lucide-react';

export default function RoutineEditor() {
  const {
    weeklyRoutine,
    addRoutineSlot,
    updateRoutineSlot,
    deleteRoutineSlot,
    applyPresetToDay,
    resetToDefaultRoutine,
    regenerateRoutineFromSubjects,
    subjects,
    profile,
    activeDay,
    setActiveDay,
    DAYS_OF_WEEK
  } = useRoutine();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlotId, setEditingSlotId] = useState(null);

  const [slotTitle, setSlotTitle] = useState('');
  const [slotStart, setSlotStart] = useState('08:00');
  const [slotEnd, setSlotEnd] = useState('09:00');
  const [slotCategory, setSlotCategory] = useState('study');
  const [slotSubjectId, setSlotSubjectId] = useState('');

  // Active day schedule
  const currentSlots = useMemo(() => {
    const raw = weeklyRoutine[activeDay] || [];
    return [...raw].sort((a, b) => a.start.localeCompare(b.start));
  }, [weeklyRoutine, activeDay]);

  const activeDayObj = DAYS_OF_WEEK.find((d) => d.id === activeDay);

  const handleOpenAdd = () => {
    setEditingSlotId(null);
    setSlotTitle('');
    setSlotStart('08:00');
    setSlotEnd('09:00');
    setSlotCategory('study');
    setSlotSubjectId('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (slot) => {
    setEditingSlotId(slot.id);
    setSlotTitle(slot.title);
    setSlotStart(slot.start);
    setSlotEnd(slot.end);
    setSlotCategory(slot.category || 'study');
    setSlotSubjectId(slot.subjectId || '');
    setIsModalOpen(true);
  };

  const handleSubmitModal = (e) => {
    e.preventDefault();
    if (!slotTitle.trim() || !slotStart || !slotEnd) return;

    const slotPayload = {
      title: slotTitle.trim(),
      start: slotStart,
      end: slotEnd,
      category: slotCategory,
      subjectId: slotSubjectId || null
    };

    if (editingSlotId) {
      updateRoutineSlot(activeDay, editingSlotId, slotPayload);
    } else {
      addRoutineSlot(activeDay, slotPayload);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Preset Controls */}
      <div className="clean-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-main)]">
              Schedule & Timetable Editor
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Customize daily schedules, manage subject period timings, or auto-generate complete timetable
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => regenerateRoutineFromSubjects(subjects, profile?.shift)}
              className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5 shadow-xs cursor-pointer"
              title="Auto-generate complete weekly timetable using all active subjects"
            >
              <Sparkles size={13} />
              <span>Auto-Generate from Subjects</span>
            </button>

            <button
              onClick={handleOpenAdd}
              className="btn-secondary text-xs py-2 px-3"
            >
              <Plus size={14} />
              <span>Add Time Slot</span>
            </button>

            <button
              onClick={resetToDefaultRoutine}
              className="btn-secondary text-xs py-2 px-3"
              title="Reset schedule to baseline defaults"
            >
              <RotateCcw size={13} />
              <span>Reset Routine</span>
            </button>
          </div>
        </div>

        {/* 7 Days Tab Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-[var(--surface-border)] pt-3">
          {DAYS_OF_WEEK.map((day) => {
            const isActive = activeDay === day.id;
            const slotCount = (weeklyRoutine[day.id] || []).length;
            return (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card)]'
                }`}
              >
                <span>{day.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-[var(--accent-primary-text)]/20 text-[var(--accent-primary-text)]' : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--surface-border)]'}`}>
                  {slotCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Preset Buttons for Selected Day */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
          <Sparkles size={13} />
          <span>Apply Preset to <strong>{activeDayObj?.name}</strong>:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => applyPresetToDay(activeDay, 'college_morning')}
            className="px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-white/30 text-xs font-medium flex items-center gap-1.5 cursor-pointer text-[var(--text-main)] transition-colors"
            title="1st Shift College Day (8:00 AM – 1:15 PM)"
          >
            <School size={13} className="text-amber-400" />
            <span>1st Shift Morning (8:00 AM–1:15 PM)</span>
          </button>

          <button
            onClick={() => applyPresetToDay(activeDay, 'college_day')}
            className="px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-white/30 text-xs font-medium flex items-center gap-1.5 cursor-pointer text-[var(--text-main)] transition-colors"
            title="2nd Shift College Day (1:30 PM – 6:00 PM)"
          >
            <School size={13} className="text-sky-400" />
            <span>2nd Shift Day (1:30–6:00 PM)</span>
          </button>

          <button
            onClick={() => applyPresetToDay(activeDay, 'normal')}
            className="px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-white/30 text-xs font-medium flex items-center gap-1.5 cursor-pointer text-[var(--text-main)] transition-colors"
          >
            <Coffee size={13} />
            <span>Normal Study Day</span>
          </button>

          <button
            onClick={() => applyPresetToDay(activeDay, 'weekend')}
            className="px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-white/30 text-xs font-medium flex items-center gap-1.5 cursor-pointer text-[var(--text-main)] transition-colors"
          >
            <Code size={13} />
            <span>Weekend Sprint</span>
          </button>
        </div>
      </div>

      {/* Slots List */}
      <div className="space-y-2">
        {currentSlots.length === 0 ? (
          <div className="clean-card p-12 text-center text-xs text-[var(--text-muted)]">
            No schedule slots found for {activeDayObj?.name}. Click "Add Time Slot" or choose a preset above.
          </div>
        ) : (
          currentSlots.map((slot) => {
            const subject = subjects.find((s) => s.id === slot.subjectId);
            return (
              <div
                key={slot.id}
                className="clean-card p-3 sm:p-3.5 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="font-mono text-xs text-[var(--text-muted)] w-28 shrink-0 flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>{slot.start} – {slot.end}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-[var(--text-main)] truncate">
                        {slot.title}
                      </span>
                      {subject && (
                        <span className="pill-code">
                          {subject.code}
                        </span>
                      )}
                      <span className="text-[10px] text-[var(--text-subtle)] capitalize">
                        {slot.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleOpenEdit(slot)}
                    className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors cursor-pointer"
                    title="Edit slot"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    onClick={() => deleteRoutineSlot(activeDay, slot.id)}
                    className="p-1.5 rounded text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Delete slot"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="clean-card w-full max-w-md p-6 space-y-4 shadow-2xl bg-[var(--surface-card)]">
            <h3 className="text-base font-bold text-[var(--text-main)]">
              {editingSlotId ? 'Edit Schedule Slot' : `Add Slot to ${activeDayObj?.name}`}
            </h3>

            <form onSubmit={handleSubmitModal} className="space-y-4">
              <div>
                <label className="block text-xs text-[var(--text-muted)] mb-1">
                  Title or Activity Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Java Programming Practice"
                  value={slotTitle}
                  onChange={(e) => setSlotTitle(e.target.value)}
                  className="input-minimal w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    required
                    value={slotStart}
                    onChange={(e) => setSlotStart(e.target.value)}
                    className="input-minimal w-full font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    required
                    value={slotEnd}
                    onChange={(e) => setSlotEnd(e.target.value)}
                    className="input-minimal w-full font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Category
                  </label>
                  <select
                    value={slotCategory}
                    onChange={(e) => setSlotCategory(e.target.value)}
                    className="input-minimal w-full"
                  >
                    <option value="study">Academic Study</option>
                    <option value="skill">Practical Skill</option>
                    <option value="college">College & Lab</option>
                    <option value="meal">Meal & Snacks</option>
                    <option value="break">Rest & Break</option>
                    <option value="personal">Personal Routine</option>
                    <option value="sleep">Sleep</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">
                    Associated Subject
                  </label>
                  <select
                    value={slotSubjectId}
                    onChange={(e) => setSlotSubjectId(e.target.value)}
                    className="input-minimal w-full"
                  >
                    <option value="">None / General</option>
                    {subjects.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.code} — {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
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
                  {editingSlotId ? 'Save Changes' : 'Add to Schedule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
