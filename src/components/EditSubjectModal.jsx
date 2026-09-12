import { useState, useEffect } from 'react';
import { Edit2, AlertTriangle, X } from 'lucide-react';

const COLOR_PRESETS = [
  '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#f43f5e',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#a855f7'
];

const ICON_PRESETS = [
  '📖', '💻', '📐', '⚡', '☕', '🐍', '🧪', '⚛️',
  '🌐', '🤖', '📊', '🚀', '💼', '📈', '🎨', '🛡️',
  '🔌', '📡', '📱', '🖥️', '∫', '🔧'
];

export default function EditSubjectModal({
  isOpen,
  onClose,
  subject,
  onSave,
  showToast
}) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [icon, setIcon] = useState('📖');
  const [isReferred, setIsReferred] = useState(false);

  useEffect(() => {
    if (subject) {
      setName(subject.name || '');
      setCode(subject.code || '');
      setColor(subject.color || '#3b82f6');
      setIcon(subject.icon || '📖');
      setIsReferred(Boolean(subject.isReferred));
    }
  }, [subject]);

  if (!isOpen || !subject) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      showToast?.('Subject name cannot be empty', 'error');
      return;
    }

    onSave(subject.id, {
      name: cleanName,
      code: code.trim().toUpperCase() || cleanName.slice(0, 4).toUpperCase(),
      color,
      icon,
      isReferred
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="clean-card w-full max-w-md p-6 space-y-4 shadow-2xl bg-[var(--surface-card)] border border-[var(--surface-border-strong)]">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[var(--text-main)] flex items-center gap-2">
            <Edit2 size={16} className="text-cyan-400" />
            <span>Edit Subject</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1">
              Subject Name *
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
              Color Theme:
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
              Icon:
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

          <div>
            <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[var(--text-muted)] p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-sunken)]">
              <input
                type="checkbox"
                checked={isReferred}
                onChange={(e) => setIsReferred(e.target.checked)}
                className="rounded border-[var(--surface-border)] text-amber-500 focus:ring-amber-500 w-4 h-4"
              />
              <span className="text-[var(--text-main)] font-medium">
                ⚠️ Mark as Referred Subject (Previous Semester)
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--surface-border)]">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
