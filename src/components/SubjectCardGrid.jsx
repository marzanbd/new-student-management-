import { Clock, ChevronUp, ChevronDown, Edit2, Trash2, AlertTriangle } from 'lucide-react';

export default function SubjectCardGrid({
  subjects = [],
  weeklyRoutine = {},
  currentSemester = '4th Semester',
  onMoveSubject,
  onEditSubject,
  onDeleteSubject
}) {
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {subjects.map((sub, idx) => {
        const weeklySlots = getSubjectStats(sub.id);
        const isReferredSub = Boolean(sub.isReferred);

        return (
          <div
            key={sub.id}
            className={`clean-card p-4 flex flex-col justify-between relative overflow-hidden transition-all group ${
              isReferredSub
                ? 'border-amber-500/30 bg-amber-950/10 hover:border-amber-500/50'
                : 'hover:border-[var(--surface-border-strong)]'
            }`}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-1.5"
              style={{ backgroundColor: sub.color || '#3b82f6' }}
            />

            <div className="pl-2 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm border"
                    style={{
                      backgroundColor: `${sub.color || '#3b82f6'}15`,
                      borderColor: `${sub.color || '#3b82f6'}40`
                    }}
                  >
                    {sub.icon || '📖'}
                  </div>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[var(--surface-sunken)] border border-[var(--surface-border)] text-[var(--text-main)]">
                    {sub.code}
                  </span>
                  {isReferredSub && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                      <AlertTriangle size={10} />
                      <span>Referred</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onMoveSubject(sub.id, 'up')}
                    disabled={idx === 0}
                    title="Move Up"
                    className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-sunken)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button
                    onClick={() => onMoveSubject(sub.id, 'down')}
                    disabled={idx === subjects.length - 1}
                    title="Move Down"
                    className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-sunken)] disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronDown size={14} />
                  </button>
                  <button
                    onClick={() => onEditSubject(sub)}
                    title="Edit Subject"
                    className="p-1 rounded text-[var(--text-muted)] hover:text-cyan-400 hover:bg-[var(--surface-sunken)] cursor-pointer"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    onClick={() => onDeleteSubject(sub.id)}
                    title="Remove Subject"
                    className="p-1 rounded text-[var(--text-muted)] hover:text-rose-400 hover:bg-[var(--surface-sunken)] cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug line-clamp-2 min-h-[2.5rem]">
                {sub.name}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[var(--surface-border)] text-xs text-[var(--text-muted)] pl-2">
              <span className="flex items-center gap-1.5">
                <Clock size={12} className="text-cyan-400" />
                <span>{weeklySlots} periods / week</span>
              </span>
              <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                {sub.semester || currentSemester.split(' ')[0]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
