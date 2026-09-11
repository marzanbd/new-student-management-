import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  BookOpen,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  CalendarCheck,
  CheckSquare
} from 'lucide-react';

const PRESET_COLORS = [
  '#f43f5e', '#f97316', '#eab308', '#10b981', '#14b8a6',
  '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
  '#ec4899', '#64748b'
];

const PRESET_ICONS = ['📚', '🐍', '💻', '⚡', '🔬', '📐', '⚗️', '🌐', '☕', '🛠️', '∫', '🎯'];

export default function SubjectsManager() {
  const { subjects, addSubject, removeSubject, updateSubject, weeklyRoutine, tasks } = useRoutine();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    color: '#3b82f6',
    icon: '📚'
  });

  const handleOpenAdd = () => {
    setEditingSub(null);
    setFormData({
      name: '',
      code: '',
      color: PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)],
      icon: '📚'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub) => {
    setEditingSub(sub);
    setFormData({
      name: sub.name,
      code: sub.code,
      color: sub.color,
      icon: sub.icon || '📚'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingSub) {
      updateSubject({
        ...editingSub,
        ...formData
      });
    } else {
      addSubject(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (subId, subName) => {
    if (window.confirm(`Are you sure you want to remove subject "${subName}"?`)) {
      removeSubject(subId);
    }
  };

  // Helper: count how many times this subject appears in the weekly routine
  const getSubjectSlotCount = (subId) => {
    let count = 0;
    Object.values(weeklyRoutine).forEach(daySlots => {
      daySlots.forEach(slot => {
        if (slot.subjectId === subId) count++;
      });
    });
    return count;
  };

  // Helper: count tasks associated with this subject
  const getSubjectTaskCount = (subId) => {
    return tasks.filter(t => t.subjectId === subId).length;
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6 fade-in">
      {/* ─── Header & Action Button ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BookOpen size={28} className="text-indigo-500" />
            Subject Management
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Add, customize, or remove subjects for CST 4th Semester
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary text-xs cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add Subject
        </button>
      </div>

      {/* ─── Subjects Grid ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((sub) => {
          const slotCount = getSubjectSlotCount(sub.id);
          const taskCount = getSubjectTaskCount(sub.id);

          return (
            <div
              key={sub.id}
              className="p-5 rounded-3xl glass-panel relative overflow-hidden flex flex-col justify-between transition-all hover:scale-[1.01]"
              style={{
                borderLeft: `5px solid ${sub.color}`
              }}
            >
              {/* Top Row: Icon, Code & Action Buttons */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                    style={{
                      backgroundColor: `${sub.color}20`,
                      border: `1px solid ${sub.color}40`
                    }}
                  >
                    {sub.icon || '📚'}
                  </div>
                  <div>
                    <span
                      className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-md"
                      style={{
                        backgroundColor: `${sub.color}20`,
                        color: sub.color
                      }}
                    >
                      {sub.code || 'SUB'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                      {sub.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(sub)}
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-slate-200/50 dark:hover:bg-white/10 transition-all cursor-pointer"
                    title="Edit Subject"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(sub.id, sub.name)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
                    title="Remove Subject"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Bottom Row: Stats Pills */}
              <div className="flex items-center gap-3 pt-3 mt-2 border-t border-slate-200/50 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span className="flex items-center gap-1.5">
                  <CalendarCheck size={14} className="text-indigo-500" />
                  {slotCount} weekly periods
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckSquare size={14} className="text-emerald-500" />
                  {taskCount} tasks
                </span>
              </div>
            </div>
          );
        })}

        {subjects.length === 0 && (
          <div className="col-span-full p-12 text-center rounded-3xl glass-panel">
            <BookOpen size={40} className="mx-auto text-slate-400 mb-2" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">No Subjects Found</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Click "Add Subject" above to register your semester subjects.
            </p>
          </div>
        )}
      </div>

      {/* ─── Add / Edit Subject Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-md p-6 md:p-8 rounded-3xl glass-panel bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                {editingSub ? 'Edit Subject' : 'Add New Subject'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Synced to your Firebase account across all devices
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Subject Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Subject Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Data Communication"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full"
                />
              </div>

              {/* Subject Code */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Subject Code / Abbreviation
                </label>
                <input
                  type="text"
                  placeholder="e.g. DC-401"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full font-mono uppercase"
                />
              </div>

              {/* Icon Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Choose Icon
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_ICONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setFormData({ ...formData, icon })}
                      className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all cursor-pointer ${
                        formData.icon === icon
                          ? 'bg-indigo-600 text-white shadow-md scale-110'
                          : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Choose Theme Color
                </label>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-7 h-7 rounded-full transition-all cursor-pointer ${
                        formData.color === color ? 'ring-4 ring-indigo-500/40 scale-125' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-7 h-7 p-0 border-0 rounded-full cursor-pointer bg-transparent"
                    title="Custom color"
                  />
                </div>
              </div>

              {/* Actions */}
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
                  <Save size={16} /> {editingSub ? 'Update Subject' : 'Create Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
