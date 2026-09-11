import { useState, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Download,
  Upload,
  RotateCcw,
  User,
  ShieldCheck,
  Save
} from 'lucide-react';

export default function Profile() {
  const {
    profile,
    updateProfile,
    exportRoutineBackup,
    importRoutineBackup,
    resetToDefaultRoutine
  } = useRoutine();

  const fileInputRef = useRef(null);

  const [name, setName] = useState(profile.name || 'Polytechnic Student');
  const [department, setDepartment] = useState(profile.department || 'Computer Science & Technology');
  const [semester, setSemester] = useState(profile.semester || '4th Semester');
  const [targetGpa, setTargetGpa] = useState(profile.targetGpa || '3.80');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      department: department.trim(),
      semester: semester.trim(),
      targetGpa: targetGpa.trim()
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        importRoutineBackup(json);
      } catch {
        alert('Invalid JSON file. Please provide a valid backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* 1. Student Profile Settings */}
      <div className="clean-card p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-base">
            <User size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--text-main)]">
              Student Profile & Target
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Personalize your study hub information
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Student Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-minimal w-full"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Department / Program
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="input-minimal w-full"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Current Semester
              </label>
              <input
                type="text"
                required
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="input-minimal w-full"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Board Exam Target GPA
              </label>
              <input
                type="text"
                required
                value={targetGpa}
                onChange={(e) => setTargetGpa(e.target.value)}
                className="input-minimal w-full font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="btn-primary"
            >
              <Save size={14} />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>

      {/* 2. Backup & Data Management (Offline Persistence) */}
      <div className="clean-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center font-bold text-base">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--text-main)]">
              Data Backup & Storage
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Your routine and tasks are saved securely in your browser. Export anytime to create backups.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Export JSON */}
          <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col justify-between space-y-3">
            <div>
              <div className="font-semibold text-xs text-[var(--text-main)] mb-1 flex items-center gap-1.5">
                <Download size={14} />
                <span>Export Backup (JSON)</span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Download your entire schedule, subjects list, and tasks to your computer.
              </p>
            </div>
            <button
              onClick={exportRoutineBackup}
              className="btn-secondary text-xs w-full"
            >
              <span>Download Backup File</span>
            </button>
          </div>

          {/* Import JSON */}
          <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col justify-between space-y-3">
            <div>
              <div className="font-semibold text-xs text-[var(--text-main)] mb-1 flex items-center gap-1.5">
                <Upload size={14} />
                <span>Restore from Backup</span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Load a previously exported JSON backup file to restore your schedule.
              </p>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary text-xs w-full"
            >
              <span>Choose JSON File</span>
            </button>
          </div>
        </div>

        {/* Reset to Default CST 4th Semester */}
        <div className="pt-4 border-t border-[var(--surface-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[var(--text-main)]">
              Factory Reset Schedule
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              Restore the initial 8 subjects and CST 4th Semester weekly schedule.
            </div>
          </div>
          <button
            onClick={() => {
              if (window.confirm('Reset all schedule data to the default CST 4th Semester routine?')) {
                resetToDefaultRoutine();
              }
            }}
            className="btn-secondary text-xs text-rose-400 hover:text-rose-300 hover:border-rose-500/30"
          >
            <RotateCcw size={13} />
            <span>Reset to Default Routine</span>
          </button>
        </div>
      </div>
    </div>
  );
}
