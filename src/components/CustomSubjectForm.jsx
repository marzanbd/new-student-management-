import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

const COLOR_PRESETS = [
  '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#f43f5e',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#a855f7'
];

const ICON_PRESETS = [
  '📖', '💻', '📐', '⚡', '☕', '🐍', '🧪', '⚛️',
  '🌐', '🤖', '📊', '🚀', '💼', '📈', '🎨', '🛡️',
  '🔌', '📡', '📱', '🖥️', '∫', '🔧'
];

export default function CustomSubjectForm({
  subjects = [],
  onSubmit,
  onCancel,
  showToast
}) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [icon, setIcon] = useState('📖');
  const [isReferred, setIsReferred] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      showToast?.('Please enter a subject name', 'error');
      return;
    }

    const cleanCode = code.trim().toUpperCase() || cleanName.slice(0, 4).toUpperCase();

    if (subjects.some((s) => s.code === cleanCode || s.name.toLowerCase() === cleanName.toLowerCase())) {
      showToast?.(`Subject "${cleanName}" is already in your subjects list`, 'warning');
      return;
    }

    if (isReferred) {
      const existingReferred = subjects.filter((s) => s.isReferred).length;
      if (existingReferred >= 3) {
        showToast?.(
          'BTEB policy allows at most 3 referred subjects per semester for regular students.',
          'warning'
        );
      }
    }

    onSubmit({
      name: cleanName,
      code: cleanCode,
      color,
      icon,
      isReferred
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">
          Subject Name *
        </label>
        <input
          type="text"
          required
          placeholder="e.g. Advanced Java & Spring Boot"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-minimal w-full"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">
          Course Code / Short Name *
        </label>
        <input
          type="text"
          required
          placeholder="e.g. 28541 or JAVA"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="input-minimal w-full font-mono"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
          Subject Card Color:
        </label>
        <div className="flex items-center gap-2 flex-wrap">
          {COLOR_PRESETS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                color === c ? 'scale-125 border-white shadow-md' : 'border-transparent hover:scale-110'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
          Subject Icon / Emoji:
        </label>
        <div className="flex items-center gap-1.5 flex-wrap">
          {ICON_PRESETS.map((ic) => (
            <button
              key={ic}
              type="button"
              onClick={() => setIcon(ic)}
              className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center border transition-all cursor-pointer ${
                icon === ic
                  ? 'bg-cyan-500/20 border-cyan-400 scale-110'
                  : 'bg-[var(--surface-sunken)] border-[var(--surface-border)] hover:border-[var(--text-muted)]'
              }`}
            >
              {ic}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-1">
        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-sunken)] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isReferred}
            onChange={(e) => setIsReferred(e.target.checked)}
            className="rounded border-[var(--surface-border)] text-amber-500 focus:ring-amber-500 w-4 h-4"
          />
          <div>
            <div className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
              <AlertTriangle size={13} className="text-amber-400" />
              <span>Mark as Referred Subject</span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">
              Check this if this course is from a previous semester that you are retaking.
            </p>
          </div>
        </label>
      </div>

      <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--surface-border)]">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary text-xs"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary text-xs"
        >
          Create & Add Subject
        </button>
      </div>
    </form>
  );
}
