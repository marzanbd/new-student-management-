import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Calendar,
  Plus,
  RotateCcw,
  Save,
  X,
  Tag,
  GraduationCap,
  BookOpen,
  Sparkles
} from 'lucide-react';
import Timeline from '../components/Timeline';
import { CATEGORIES } from '../data/defaultData';

export default function RoutineEditor() {
  const {
    weeklyRoutine,
    addRoutineSlot,
    updateRoutineSlot,
    deleteRoutineSlot,
    applyDayPreset,
    loadPersonalSchedule,
    completedSlots,
    toggleSlotDone,
    subjects,
    activeDay,
    setActiveDay,
    DAYS_OF_WEEK
  } = useRoutine();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    start: '08:00',
    end: '09:00',
    category: 'study',
    subjectId: ''
  });

  const daySlots = weeklyRoutine[activeDay] || [];
  const currentDayInfo = DAYS_OF_WEEK.find(d => d.id === activeDay);

  const handleOpenAdd = () => {
    setEditingSlot(null);
    setFormData({
      title: '',
      start: '08:00',
      end: '09:00',
      category: 'study',
      subjectId: subjects[0]?.id || ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (slot) => {
    setEditingSlot(slot);
    setFormData({
      title: slot.title,
      start: slot.start,
      end: slot.end,
      category: slot.category || 'study',
      subjectId: slot.subjectId || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingSlot) {
      updateRoutineSlot(activeDay, {
        ...editingSlot,
        ...formData
      });
    } else {
      addRoutineSlot(activeDay, formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (slotId) => {
    if (window.confirm('Are you sure you want to remove this schedule slot?')) {
      deleteRoutineSlot(activeDay, slotId);
    }
  };

  // Filtered slots
  const filteredSlots = filterCategory === 'all'
    ? daySlots
    : daySlots.filter(s => s.category === filterCategory);

  return (
    <div className="space-y-6 pb-20 lg:pb-6 fade-in">
      {/* ─── Header & Action Controls ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Calendar size={28} className="text-indigo-500" />
            Daily Routine & Timetable
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Java, OS Power User & Automation প্রতিদিন • Python উইকেন্ডে (শুক্র-শনি)
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => loadPersonalSchedule()}
            className="btn-secondary text-xs cursor-pointer text-indigo-600 dark:text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/10"
            title="Load your exact 3 day presets and 8 subjects"
          >
            <RotateCcw size={14} /> আমার পার্সোনাল রুটিন লোড করুন
          </button>
          <button
            onClick={handleOpenAdd}
            className="btn-primary text-xs cursor-pointer"
          >
            <Plus size={16} /> Add Slot
          </button>
        </div>
      </div>

      {/* ─── Day Presets Banner ─── */}
      <div className="p-4 rounded-3xl glass-panel bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent border border-indigo-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider block">
              Quick Day Presets for {currentDayInfo?.fullBangla}:
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              আজকের দিনে নিচের যে কোনো একটি শিডিউল টেমপ্লেট সেট করুন:
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => applyDayPreset(activeDay, 'college')}
              className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-pink-500/15 hover:bg-pink-500/25 text-pink-600 dark:text-pink-400 border border-pink-500/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <GraduationCap size={15} /> 🏫 কলেজ-ডে (১:৩০–৬:০০)
            </button>
            <button
              onClick={() => applyDayPreset(activeDay, 'normal')}
              className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <BookOpen size={15} /> 📖 নরমাল ডে (ফুল স্টাডি)
            </button>
            <button
              onClick={() => applyDayPreset(activeDay, 'weekend')}
              className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-teal-500/15 hover:bg-teal-500/25 text-teal-600 dark:text-teal-400 border border-teal-500/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles size={15} /> 🚀 উইকেন্ড (+Python)
            </button>
          </div>
        </div>
      </div>

      {/* ─── Day Selector Pills (শনিবার to শুক্রবার) ─── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {DAYS_OF_WEEK.map((day) => {
          const isActive = activeDay === day.id;
          const slotCount = (weeklyRoutine[day.id] || []).length;
          return (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id)}
              className={`flex-shrink-0 flex flex-col items-center py-2.5 px-5 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105 font-bold'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="text-sm font-bold">{day.bangla}</span>
              <span className={`text-[10px] ${isActive ? 'text-indigo-100' : 'text-slate-400'}`}>
                {day.english.slice(0, 3)} ({slotCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* ─── Filter & Stats Bar ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl glass-panel text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900 dark:text-white">
            {currentDayInfo?.fullBangla} ({currentDayInfo?.english}):
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {daySlots.length} Total Activities
          </span>
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-2">
          <Tag size={14} className="text-slate-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-xs py-1.5 px-3"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ─── Slots Timeline ─── */}
      <Timeline
        slots={filteredSlots}
        activeSlotId={null}
        completedSlots={completedSlots}
        onToggleDone={toggleSlotDone}
        onEditSlot={handleOpenEdit}
        onDeleteSlot={handleDelete}
        canEdit={true}
      />

      {/* ─── Add / Edit Slot Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-lg p-6 md:p-8 rounded-3xl glass-panel bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                {editingSlot ? 'Edit Routine Slot' : 'Add New Routine Slot'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                For {currentDayInfo?.fullBangla} ({currentDayInfo?.english})
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Title / Subject Activity *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Java Programming (একাডেমিক) or n8n Automation"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full"
                />
              </div>

              {/* Start & End Times */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Start Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.start}
                    onChange={(e) => setFormData({ ...formData, start: e.target.value })}
                    className="w-full font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    End Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.end}
                    onChange={(e) => setFormData({ ...formData, end: e.target.value })}
                    className="w-full font-mono"
                  />
                </div>
              </div>

              {/* Category & Subject Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Link Subject (Optional)
                  </label>
                  <select
                    value={formData.subjectId}
                    onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
                    className="w-full"
                  >
                    <option value="">-- No specific subject --</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.code} - {s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs cursor-pointer"
                >
                  <Save size={16} /> Save Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
