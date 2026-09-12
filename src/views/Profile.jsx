import { useState, useRef, useMemo } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  Download,
  Upload,
  RotateCcw,
  User,
  Save,
  Sun,
  Moon,
  Lock,
  Database,
  GraduationCap,
  Building2,
  Cpu,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Check,
  X,
  ArrowRight,
  BookOpen,
  Target,
  FileText,
  ChevronDown
} from 'lucide-react';
import { POLYTECHNIC_TECHNOLOGIES, SEMESTERS, SHIFTS } from '../data/polytechnicData';
import { getRecommendedSubjects } from '../data/btebCurriculumData';
import { generateSmartRoutine } from '../utils/routineGenerator';

export default function Profile() {
  const {
    currentUser,
    profile,
    subjects,
    updateProfile,
    applyGeneratedRoutine,
    regenerateRoutineFromSubjects,
    exportRoutineBackup,
    importRoutineBackup,
    resetToDefaultRoutine,
    showToast
  } = useRoutine();

  const fileInputRef = useRef(null);

  // Helper to extract a clean student name without displaying raw emails
  const getCleanInitialName = () => {
    const raw = profile?.name || currentUser?.name || currentUser?.displayName || '';
    if (raw && !raw.includes('@')) return raw;
    if (raw && raw.includes('@')) {
      const prefix = raw.split('@')[0];
      return prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }
    return '';
  };

  // Form State
  const [name, setName] = useState(getCleanInitialName);
  const [shift, setShift] = useState(profile?.shift || 'morning');
  const [semester, setSemester] = useState(profile?.semester || '4th Semester');
  const [targetGpa, setTargetGpa] = useState(profile?.targetGpa || '3.80');
  const [isSaving, setIsSaving] = useState(false);

  // Semester Change Confirmation Modal State
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingSemester, setPendingSemester] = useState(null);

  // Department & Polytechnic identification
  const deptObj = useMemo(() => {
    return (
      POLYTECHNIC_TECHNOLOGIES.find(
        (t) => t.id === profile?.departmentId || t.name === profile?.department || t.shortName === profile?.department
      ) || POLYTECHNIC_TECHNOLOGIES[0]
    );
  }, [profile?.departmentId, profile?.department]);

  const deptId = profile?.departmentId || deptObj?.id || 'cst';
  const departmentName = profile?.department || deptObj?.name || 'Computer Science & Technology (CST)';
  const polytechnicName = profile?.polytechnic || 'Dhaka Polytechnic Institute';

  // Preview subjects for the pending semester
  const pendingSubjects = useMemo(() => {
    if (!pendingSemester) return [];
    return getRecommendedSubjects(deptId, pendingSemester);
  }, [deptId, pendingSemester]);

  // Request a semester change (triggers confirmation dialog)
  const handleSemesterSelect = (newSem) => {
    if (newSem === profile?.semester) {
      setSemester(newSem);
      return;
    }
    setPendingSemester(newSem);
    setIsConfirmModalOpen(true);
  };

  // User confirmed the semester switch
  const handleConfirmSemesterChange = () => {
    if (!pendingSemester) return;

    // 1. Get new curriculum subjects for the new semester
    const newSubjects = getRecommendedSubjects(deptId, pendingSemester);

    // 2. Synthesize new weekly timetable
    const synthesized = generateSmartRoutine({
      shift,
      subjects: newSubjects,
      extraSkills: profile?.skills || [],
      collegeDays: ['sat', 'sun', 'mon', 'tue', 'wed', 'thu']
    });

    // 3. Apply changes across context, storage, and cloud
    applyGeneratedRoutine({
      subjects: synthesized.subjects,
      weeklyRoutine: synthesized.weeklyRoutine,
      profile: {
        ...profile,
        name: name.trim() || profile?.name || 'Polytechnic Student',
        semester: pendingSemester,
        shift,
        targetGpa: targetGpa.trim()
      }
    });

    setSemester(pendingSemester);
    setIsConfirmModalOpen(false);
    setPendingSemester(null);
    showToast(`Promoted to ${pendingSemester}! Routine & ${newSubjects.length} subjects updated.`, 'success');
  };

  // User cancelled the semester switch
  const handleCancelSemesterChange = () => {
    setPendingSemester(null);
    setIsConfirmModalOpen(false);
  };

  // Save standard profile fields (Name, Shift, Target GPA)
  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsSaving(true);

    // If semester was changed but modal wasn't triggered
    if (semester !== profile?.semester) {
      setPendingSemester(semester);
      setIsConfirmModalOpen(true);
      setIsSaving(false);
      return;
    }

    // If shift was changed, regenerate timetable timings
    if (shift !== profile?.shift) {
      regenerateRoutineFromSubjects(subjects, shift);
    }

    updateProfile({
      name: name.trim() || profile?.name || 'Polytechnic Student',
      semester,
      shift,
      targetGpa: targetGpa.trim()
    });

    setTimeout(() => {
      setIsSaving(false);
    }, 400);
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
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* 1. Student Identity Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--surface-border-strong)] bg-gradient-to-br from-[var(--surface-card)] via-[var(--bg-base)] to-[var(--surface-card)] p-5 sm:p-6 shadow-xl">
        <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-extrabold text-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0">
              {name ? name.substring(0, 2).toUpperCase() : 'PS'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-main)] tracking-tight">
                  {name || 'Polytechnic Student'}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck size={12} />
                  <span>BTEB Probidhan-2022</span>
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1 font-medium text-[var(--text-main)]">
                  <Building2 size={13} className="text-emerald-400" />
                  {polytechnicName}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[var(--text-muted)]">
                  <Cpu size={13} className="text-cyan-400" />
                  {departmentName}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end flex-wrap">
            <div className="px-3 py-1.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-right">
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Current Semester</p>
              <p className="text-xs sm:text-sm font-bold text-emerald-400">{profile?.semester || '4th Semester'}</p>
            </div>
            <div className="px-3 py-1.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-right">
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Enrolled</p>
              <p className="text-xs sm:text-sm font-bold text-[var(--text-main)]">{subjects?.length || 0} Subjects</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Academic Credentials & Settings Form */}
      <div className="clean-card p-5 sm:p-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-[var(--surface-border)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-base">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
                Student Profile & Academic Settings
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Manage your student identity, semester progression, shift, and board GPA target
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
            <Lock size={12} />
            <span>Institute & Tech Locked</span>
          </span>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column: Student Details & Board Record */}
            <div className="space-y-4">
              {/* Student Name */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                  Full Name (Student Name)
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-main)] outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-[var(--text-muted)]/50"
                    placeholder="e.g. Sifat Ahmed"
                  />
                </div>
              </div>

              {/* Polytechnic Institute (Locked) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5 flex items-center justify-between">
                  <span>Polytechnic Institute</span>
                  <span className="text-[10px] text-amber-500 font-bold flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    <Lock size={10} /> Board Record Locked
                  </span>
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Building2 size={16} />
                  </div>
                  <input
                    type="text"
                    disabled
                    value={polytechnicName}
                    className="w-full rounded-xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm opacity-80 cursor-not-allowed font-medium text-[var(--text-main)]"
                    title="Polytechnic Institute is permanently locked to your BTEB registration record"
                  />
                </div>
              </div>

              {/* Technology / Department (Locked) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5 flex items-center justify-between">
                  <span>Technology / Department</span>
                  <span className="text-[10px] text-amber-500 font-bold flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    <Lock size={10} /> Board Record Locked
                  </span>
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Cpu size={16} />
                  </div>
                  <input
                    type="text"
                    disabled
                    value={departmentName}
                    className="w-full rounded-xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm opacity-80 cursor-not-allowed font-medium text-[var(--text-main)]"
                    title="Department is permanently locked to your official BTEB registration record"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Semester, Shift, and GPA */}
            <div className="space-y-4">
              {/* Current Semester (Interactive with Auto-Update Routine Confirmation) */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5 flex items-center justify-between">
                  <span>Current Academic Semester</span>
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <Sparkles size={10} /> Auto-Updates Routine
                  </span>
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-emerald-400">
                    <GraduationCap size={16} />
                  </div>
                  <select
                    value={semester}
                    onChange={(e) => handleSemesterSelect(e.target.value)}
                    className="w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] pl-10 pr-9 py-2.5 text-xs sm:text-sm font-bold text-emerald-400 cursor-pointer hover:border-emerald-500/50 transition-all appearance-none outline-none focus:border-emerald-500"
                  >
                    {SEMESTERS.map((sem) => (
                      <option key={sem} value={sem} className="text-[var(--text-main)] bg-[var(--surface-card)] font-medium">
                        {sem}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-muted)]">
                    <ChevronDown size={16} />
                  </div>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] mt-1">
                  Promoting to next semester automatically loads BTEB curriculum subjects & regenerates your schedule.
                </p>
              </div>

              {/* College Shift Selection */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                  Official College Shift
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShift('morning')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between gap-2 ${
                      shift === 'morning'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Sun size={16} className="text-amber-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-[var(--text-main)]">1st Shift (Morning)</p>
                        <p className="text-[10px] text-emerald-400 font-mono truncate">08:00 AM - 01:15 PM</p>
                      </div>
                    </div>
                    {shift === 'morning' && <Check size={14} className="text-emerald-400 shrink-0" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShift('day')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between gap-2 ${
                      shift === 'day'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                        : 'border-[var(--surface-border)] bg-[var(--bg-base)] hover:border-[var(--text-muted)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Moon size={16} className="text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-[var(--text-main)]">2nd Shift (Day)</p>
                        <p className="text-[10px] text-emerald-400 font-mono truncate">01:30 PM - 06:00 PM</p>
                      </div>
                    </div>
                    {shift === 'day' && <Check size={14} className="text-emerald-400 shrink-0" />}
                  </button>
                </div>
              </div>

              {/* Target GPA */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5 flex items-center justify-between">
                  <span>Board Exam Target GPA</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Scale 4.00</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 flex items-center">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-amber-400">
                      <Target size={16} />
                    </div>
                    <input
                      type="text"
                      value={targetGpa}
                      onChange={(e) => setTargetGpa(e.target.value)}
                      className="w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] pl-10 pr-3.5 py-2.5 text-xs sm:text-sm font-bold text-[var(--text-main)] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-[var(--text-muted)]/50"
                      placeholder="e.g. 3.80"
                    />
                  </div>
                  <div className="flex items-center gap-1 text-[11px]">
                    {['3.50', '3.75', '3.85', '4.00'].map((gpa) => (
                      <button
                        type="button"
                        key={gpa}
                        onClick={() => setTargetGpa(gpa)}
                        className={`px-2 py-2 rounded-lg border font-mono font-semibold cursor-pointer transition-colors ${
                          targetGpa === gpa
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-400 font-bold'
                            : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {gpa}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Bottom Actions */}
          <div className="pt-3 border-t border-[var(--surface-border)] flex items-center justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <Save size={15} />
              <span>{isSaving ? 'Saving Changes...' : 'Save Profile Settings'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3. Data Backup & Schedule Recovery */}
      <div className="clean-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-[var(--surface-border)]">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-base">
            <Database size={20} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
              Data Backup & Schedule Recovery
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              All progress is synced with the cloud. You can also download or restore offline JSON backups.
            </p>
          </div>
        </div>

        {/* Local JSON Backup & Export Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Export JSON */}
          <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col justify-between space-y-3 hover:border-[var(--text-muted)]/40 transition-colors">
            <div>
              <div className="font-semibold text-xs text-[var(--text-main)] mb-1 flex items-center gap-1.5">
                <Download size={14} className="text-emerald-400" />
                <span>Export Backup (JSON)</span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Download your complete schedule, subjects list, and study tasks to your device.
              </p>
            </div>
            <button
              type="button"
              onClick={exportRoutineBackup}
              className="btn-secondary text-xs w-full flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span>Download Backup File</span>
            </button>
          </div>

          {/* Import JSON */}
          <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] flex flex-col justify-between space-y-3 hover:border-[var(--text-muted)]/40 transition-colors">
            <div>
              <div className="font-semibold text-xs text-[var(--text-main)] mb-1 flex items-center gap-1.5">
                <Upload size={14} className="text-blue-400" />
                <span>Restore from Backup</span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Load a previously exported JSON backup file to restore your subjects and routine.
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
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary text-xs w-full flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Upload size={13} />
              <span>Choose JSON File</span>
            </button>
          </div>
        </div>

        {/* Reset to Default Routine */}
        <div className="pt-3 border-t border-[var(--surface-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[var(--text-main)]">
              Factory Reset Schedule
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              Restore the initial 8 subjects and CST 4th Semester baseline schedule.
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to reset all schedule data to the default baseline routine?')) {
                resetToDefaultRoutine();
              }
            }}
            className="btn-secondary text-xs text-rose-400 hover:text-rose-300 hover:border-rose-500/30 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset to Baseline Routine</span>
          </button>
        </div>
      </div>

      {/* 4. SEMESTER CHANGE CONFIRMATION MODAL */}
      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-lg bg-[var(--surface-card)] border border-[var(--surface-border-strong)] rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4 my-auto">
            {/* Modal Glow Header */}
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <AlertTriangle size={22} />
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
                  Switch to {pendingSemester} & Update Routine?
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Are you sure you want to change your semester? Switching to <strong>{pendingSemester}</strong> will automatically update your enrolled subjects and regenerate your weekly timetable for <strong>{departmentName}</strong>.
                </p>
              </div>
            </div>

            {/* Curriculum Subjects Preview Box */}
            <div className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span className="flex items-center gap-1 text-[var(--text-main)]">
                  <BookOpen size={13} className="text-emerald-400" />
                  <span>Official BTEB {pendingSemester} Subjects ({pendingSubjects.length})</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">Probidhan-2022</span>
              </div>

              <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                {pendingSubjects.length > 0 ? (
                  pendingSubjects.map((sub) => (
                    <div
                      key={sub.id || sub.code}
                      className="p-1.5 rounded-lg bg-[var(--surface-card)] border border-[var(--surface-border)] flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0 truncate">
                        <span className="text-sm shrink-0">{sub.icon || '📖'}</span>
                        <span className="font-semibold text-[var(--text-main)] truncate">{sub.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded shrink-0">
                        {sub.code}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[var(--text-muted)] italic py-2 text-center">
                    No curriculum subjects registered for this semester.
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancelSemesterChange}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[var(--surface-border)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSemesterChange}
                className="w-full sm:w-auto px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <Sparkles size={14} />
                <span>Confirm & Update Routine</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
