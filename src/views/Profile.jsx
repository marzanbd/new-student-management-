import { useState, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Download,
  Upload,
  RotateCcw,
  User,
  Save,
  Sun,
  Moon,
  CheckCircle2,
  Cloud,
  RefreshCw
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS
} from '../data/polytechnicData';
import { isFirebaseConfigured } from '../firebase';

export default function Profile() {
  const {
    profile,
    updateProfile,
    exportRoutineBackup,
    importRoutineBackup,
    resetToDefaultRoutine,
    syncNowToCloud,
    lastCloudSyncTime,
    isCloudSyncing,
    currentUser
  } = useRoutine();

  const fileInputRef = useRef(null);

  const [name, setName] = useState(profile.name || 'Polytechnic Student');
  const [department, setDepartment] = useState(profile.department || 'Computer Science & Technology (CST)');
  const [semester, setSemester] = useState(profile.semester || '4th Semester');
  const [shift, setShift] = useState(profile.shift || 'morning');
  const [polytechnic, setPolytechnic] = useState(profile.polytechnic || 'Dhaka Polytechnic Institute');
  const [targetGpa, setTargetGpa] = useState(profile.targetGpa || '3.80');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      department: department.trim(),
      semester: semester.trim(),
      shift,
      polytechnic: polytechnic.trim(),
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
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-text)] flex items-center justify-center font-bold text-base">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--text-main)]">
                Student Profile & Polytechnic Identity
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Personalize your department, semester, and college shift
              </p>
            </div>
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
                className="input-minimal w-full text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Polytechnic Institute
              </label>
              <input
                type="text"
                list="profile-institutes"
                value={polytechnic}
                onChange={(e) => setPolytechnic(e.target.value)}
                className="input-minimal w-full text-xs"
              />
              <datalist id="profile-institutes">
                {POLYTECHNIC_INSTITUTES.map((inst, idx) => (
                  <option key={idx} value={inst} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Technology / Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="input-minimal w-full text-xs"
              >
                {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
                  <option key={tech.id} value={tech.name}>
                    {tech.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                Current Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="input-minimal w-full text-xs"
              >
                {SEMESTERS.map((sem, idx) => (
                  <option key={idx} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>

            {/* Shift Radio/Buttons */}
            <div>
              <label className="block text-xs text-[var(--text-muted)] mb-1">
                College Shift
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShift('morning')}
                  className={`py-2 px-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    shift === 'morning'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold shadow-xs'
                      : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                  }`}
                >
                  <Sun size={12} className="shrink-0" />
                  <span>1st Shift (Morning)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShift('day')}
                  className={`py-2 px-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    shift === 'day'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold shadow-xs'
                      : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                  }`}
                >
                  <Moon size={12} className="shrink-0" />
                  <span>2nd Shift (Day)</span>
                </button>
              </div>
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
                className="input-minimal w-full font-mono text-xs"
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


      {/* 2. Cloud Synchronization & Backup */}
      <div className="clean-card p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center font-bold text-base">
              <Cloud size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--text-main)]">
                Cloud Sync & Auto-Backup
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Your timetable, subjects, and study progress are securely saved across your devices.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <CheckCircle2 size={13} />
            <span>{isFirebaseConfigured ? 'Cloud Sync Active' : 'Local Storage Active'}</span>
          </div>
        </div>

        {/* Sync Action Card */}
        <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[var(--text-main)]">
              Account Status: {currentUser?.name ? `${currentUser.name} (${currentUser.email || 'Online'})` : 'Student Account'}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              {lastCloudSyncTime ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">✓ Up to date • Last synced at {lastCloudSyncTime}</span>
              ) : (
                <span>All modifications auto-save in real-time as you study.</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={syncNowToCloud}
            disabled={isCloudSyncing}
            className="btn-primary text-xs py-2 px-4 shrink-0 flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={13} className={isCloudSyncing ? 'animate-spin' : ''} />
            <span>{isCloudSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>

        {/* Local JSON Backup & Export */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Export JSON */}
          <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col justify-between space-y-3">
            <div>
              <div className="font-semibold text-xs text-[var(--text-main)] mb-1 flex items-center gap-1.5">
                <Download size={14} />
                <span>Export Backup (JSON)</span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Download your complete schedule, subjects list, and tasks to your computer.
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

        {/* Reset to Default */}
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
              if (window.confirm('Reset all schedule data to default routine?')) {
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
