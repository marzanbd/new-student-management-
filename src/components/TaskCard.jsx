import { CheckCircle2, Circle, Clock, Edit3, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../data/defaultData';

export default function TaskCard({
  slot,
  subject,
  isActive,
  isDone,
  onToggleDone,
  onEdit,
  onDelete,
  canEdit = false
}) {
  const categoryConfig = CATEGORIES.find(c => c.id === slot.category) || CATEGORIES[0];

  return (
    <div
      className={`group relative flex items-start gap-3 md:gap-4 p-4 rounded-2xl glass-panel transition-all ${
        isActive
          ? 'border-indigo-500/60 dark:border-indigo-400/60 ring-2 ring-indigo-500/25 bg-indigo-500/5 dark:bg-indigo-500/10'
          : isDone
          ? 'opacity-65 hover:opacity-100 bg-slate-100/40 dark:bg-slate-900/40'
          : 'hover:border-slate-300 dark:hover:border-white/20'
      }`}
    >
      {/* Time & Active Dot Indicator */}
      <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
        <div
          className={`w-3.5 h-3.5 rounded-full border-2 transition-all flex items-center justify-center ${
            isActive
              ? 'bg-indigo-500 border-indigo-200 dark:border-indigo-400 animate-pulse scale-110 shadow-lg shadow-indigo-500/50'
              : isDone
              ? 'bg-emerald-500 border-emerald-400'
              : 'border-slate-400/60 dark:border-slate-600 bg-transparent'
          }`}
        />
        <div className="w-0.5 h-full min-h-[40px] bg-slate-200 dark:bg-slate-800 my-1 group-last:hidden" />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          {/* Time Badge */}
          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300">
            <Clock size={12} />
            {slot.start} – {slot.end}
          </span>

          {/* Active Status Badge */}
          {isActive && (
            <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500 text-white shadow-sm shadow-indigo-500/30">
              Active Now
            </span>
          )}

          {/* Category Tag */}
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-lg"
            style={{
              backgroundColor: categoryConfig.bg,
              color: categoryConfig.color
            }}
          >
            {categoryConfig.label}
          </span>

          {/* Subject Badge if linked */}
          {subject && (
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1"
              style={{
                backgroundColor: `${subject.color}18`,
                color: subject.color,
                border: `1px solid ${subject.color}35`
              }}
            >
              <span>{subject.icon || '📚'}</span>
              <span>{subject.code || subject.name}</span>
            </span>
          )}
        </div>

        {/* Slot Title */}
        <h4
          className={`text-base font-bold tracking-tight text-slate-900 dark:text-white transition-all ${
            isDone ? 'line-through text-slate-400 dark:text-slate-500' : ''
          }`}
        >
          {slot.title}
        </h4>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 flex-shrink-0 self-center">
        {canEdit && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(slot);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-slate-200/50 dark:hover:bg-white/10 transition-all cursor-pointer"
              title="Edit Slot"
            >
              <Edit3 size={16} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(slot.id);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
              title="Delete Slot"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}

        {/* Done / Toggle Checkbox */}
        <button
          onClick={() => onToggleDone?.(slot.id)}
          className={`p-2 rounded-xl transition-all cursor-pointer ${
            isDone
              ? 'text-emerald-500 bg-emerald-500/10 scale-105'
              : 'text-slate-400 hover:text-emerald-500 hover:bg-slate-200/60 dark:hover:bg-white/10'
          }`}
          title={isDone ? 'Mark as incomplete' : 'Mark as completed'}
        >
          {isDone ? <CheckCircle2 size={22} /> : <Circle size={22} />}
        </button>
      </div>
    </div>
  );
}
