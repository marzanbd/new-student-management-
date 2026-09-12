import { FolderOpen, Plus, RotateCcw, Check, X } from 'lucide-react';

export default function CurriculumSyncModal({
  isOpen,
  onClose,
  deptName,
  deptCode,
  semester,
  officialSubjects = [],
  currentSubjects = [],
  onAddMissing,
  onResetToBaseline
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="clean-card w-full max-w-lg p-6 space-y-5 shadow-2xl bg-[var(--surface-card)] border border-[var(--surface-border-strong)]">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FolderOpen className="text-cyan-400" size={20} />
              <h3 className="text-base font-bold text-[var(--text-main)]">
                Curriculum Course Helper
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Official BTEB courses for <strong>{deptName} • {semester}</strong>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Subjects Preview */}
        <div className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-sunken)] space-y-2">
          <div className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center justify-between">
            <span>Official Semester Curriculum ({officialSubjects.length} Courses)</span>
            {deptCode && <span className="font-mono text-cyan-400">Code: {deptCode}</span>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
            {officialSubjects.map((s) => {
              const already = currentSubjects.some(
                (sub) => sub.code.toLowerCase() === s.code.toLowerCase()
              );
              return (
                <div
                  key={s.code}
                  className={`text-[11px] p-2 rounded-lg border flex items-center gap-2 ${
                    already
                      ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
                      : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)]'
                  }`}
                >
                  <span className="font-mono font-bold">{s.code}</span>
                  <span className="truncate flex-1">{s.name}</span>
                  {already && <Check size={12} className="text-emerald-400 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5">
          <button
            onClick={onAddMissing}
            className="w-full btn-primary text-xs py-2.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Missing Official Subjects (Keeps Referred)</span>
          </button>

          <button
            onClick={onResetToBaseline}
            className="w-full btn-secondary text-xs py-2.5 flex items-center justify-center gap-2 cursor-pointer text-amber-400 hover:text-amber-300"
          >
            <RotateCcw size={14} />
            <span>Reset Schedule to Exact {semester} Baseline</span>
          </button>
        </div>
      </div>
    </div>
  );
}
