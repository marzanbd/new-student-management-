import { useState, useRef, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import {
  POLYTECHNIC_DEPARTMENTS,
  POLYTECHNIC_SEMESTERS,
  getDepartmentById
} from '../data/departments';
import {
  Download,
  Upload,
  RotateCcw,
  Save,
  Lock,
  Unlock,
  AlertTriangle,
  Mail,
  X
} from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';
import type { CampusShift, StudentProfile } from '../types/routine';

interface PendingSaveRequest {
  fields: Partial<StudentProfile>;
  reseedDepartment: boolean;
  trackChanged: boolean;
  previousLabel: string;
  nextLabel: string;
}

interface ProfileFormProps {
  profile: StudentProfile;
  isLocked: boolean;
  onRequestSave: (request: PendingSaveRequest) => void;
}

function ProfileSettingsForm({ profile, isLocked, onRequestSave }: ProfileFormProps) {
  const [name, setName] = useState(profile.name || 'Polytechnic Student');
  const [departmentId, setDepartmentId] = useState(profile.departmentId || 'cst');
  const [semester, setSemester] = useState(profile.semester || '4th Semester');
  const [shift, setShift] = useState<CampusShift>(profile.shift || '2nd');
  const [polytechnic, setPolytechnic] = useState(
    profile.polytechnic || 'Dhaka Polytechnic Institute'
  );
  const [targetGpa, setTargetGpa] = useState(profile.targetGpa || '3.85');
  const [reseedCurriculum, setReseedCurriculum] = useState(true);

  const activeDept = getDepartmentById(profile.departmentId);
  const selectedDept = getDepartmentById(departmentId);
  const academicTrackChanged =
    departmentId !== profile.departmentId ||
    shift !== profile.shift ||
    semester !== profile.semester;
  const deptOrShiftChanged =
    departmentId !== profile.departmentId || shift !== profile.shift;

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    onRequestSave({
      fields: {
        name: name.trim(),
        departmentId: selectedDept.id,
        department: selectedDept.name,
        semester: semester.trim(),
        shift,
        polytechnic: polytechnic.trim() || 'Dhaka Polytechnic Institute',
        targetGpa: targetGpa.trim()
      },
      reseedDepartment: deptOrShiftChanged && reseedCurriculum,
      trackChanged: academicTrackChanged,
      previousLabel: `${activeDept.shortCode}, ${profile.semester} (${profile.shift} Shift)`,
      nextLabel: `${selectedDept.shortCode}, ${semester} (${shift} Shift)`
    });
  };

  return (
    <form onSubmit={handleSaveProfile} className="space-y-5">
      {isLocked && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-inner)] border border-accent-2/30 bg-accent-2-tint text-xs text-accent-2">
          <Lock size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Academic track is locked. Click “Allow edits” above before changing your department, semester, shift, or resetting your timetable.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label htmlFor="profile-name" className="block text-xs text-ink-2">
            Student name (required)
          </label>
          <input
            id="profile-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            disabled={isLocked}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="dusk-input"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="profile-institute" className="block text-xs text-ink-2">
            Polytechnic institute (required)
          </label>
          <input
            id="profile-institute"
            name="polytechnic"
            type="text"
            required
            aria-required="true"
            disabled={isLocked}
            value={polytechnic}
            onChange={(e) => setPolytechnic(e.target.value)}
            className="dusk-input"
          />
        </div>

        <div className="space-y-1 md:col-span-2">
          <label htmlFor="profile-dept" className="block text-xs text-ink-2">
            Engineering department (all 17 BTEB technologies)
          </label>
          <select
            id="profile-dept"
            name="departmentId"
            disabled={isLocked}
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            className="dusk-input"
          >
            {POLYTECHNIC_DEPARTMENTS.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.shortCode} ({dept.btebCode}): {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="profile-semester" className="block text-xs text-ink-2">
            Current semester
          </label>
          <select
            id="profile-semester"
            name="semester"
            disabled={isLocked}
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="dusk-input"
          >
            {POLYTECHNIC_SEMESTERS.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="profile-gpa" className="block text-xs text-ink-2">
            Board exam target GPA (required)
          </label>
          <input
            id="profile-gpa"
            name="targetGpa"
            type="text"
            inputMode="decimal"
            required
            aria-required="true"
            disabled={isLocked}
            value={targetGpa}
            onChange={(e) => setTargetGpa(e.target.value)}
            className="dusk-input num"
          />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <span className="block text-xs text-ink-2">Campus shift</span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-[var(--radius-inner)] border border-rule bg-paper">
            <button
              type="button"
              disabled={isLocked}
              aria-pressed={shift === '1st'}
              onClick={() => setShift('1st')}
              className={`py-2.5 px-3 rounded-[8px] text-xs font-medium border-0 transition-colors whitespace-nowrap ${isLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                } ${shift === '1st'
                  ? 'bg-accent text-accent-ink'
                  : 'bg-transparent text-muted hover:text-ink'
                }`}
            >
              1st Shift
            </button>
            <button
              type="button"
              disabled={isLocked}
              aria-pressed={shift === '2nd'}
              onClick={() => setShift('2nd')}
              className={`py-2.5 px-3 rounded-[8px] text-xs font-medium border-0 transition-colors whitespace-nowrap ${isLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                } ${shift === '2nd'
                  ? 'bg-accent text-accent-ink'
                  : 'bg-transparent text-muted hover:text-ink'
                }`}
            >
              2nd Shift
            </button>
          </div>
          <p className="text-[11px] text-muted">
            {shift === '1st'
              ? '1st Shift campus classes run 08:00 to 13:15 with afternoon self-study.'
              : '2nd Shift campus classes run 13:30 to 18:00 with morning deep study.'}
          </p>
        </div>
      </div>

      {deptOrShiftChanged && !isLocked && (
        <label className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-inner)] border border-rule bg-paper text-xs text-ink-2 cursor-pointer">
          <input
            type="checkbox"
            checked={reseedCurriculum}
            onChange={(e) => setReseedCurriculum(e.target.checked)}
            className="mt-0.5 accent-[var(--color-accent)]"
          />
          <span>
            Also replace my subjects and 7-day timetable with{' '}
            <strong className="font-medium text-ink">
              {selectedDept.shortCode} ({shift} Shift)
            </strong>
            . Uncheck to keep your current custom slots.
          </span>
        </label>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLocked}
          className="dusk-btn dusk-btn--primary dusk-btn--app"
        >
          <Save size={14} aria-hidden="true" />
          <span>Save profile</span>
        </button>
      </div>
    </form>
  );
}

export default function Profile() {
  const {
    profile,
    updateProfile,
    toggleProfileLock,
    exportRoutineBackup,
    importRoutineBackup,
    resetToDefaultRoutine
  } = useRoutine();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState('');
  const [pendingSave, setPendingSave] = useState<PendingSaveRequest | null>(null);
  const [lockAfterSave, setLockAfterSave] = useState(true);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const isLocked = Boolean(profile.profileLocked);
  const activeDept = getDepartmentById(profile.departmentId);
  const profileFormKey = `${profile.name}|${profile.departmentId}|${profile.semester}|${profile.shift}|${profile.polytechnic}|${profile.targetGpa}|${isLocked}`;

  useEffect(() => {
    if (!pendingSave && !confirmResetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendingSave(null);
        setConfirmResetOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [pendingSave, confirmResetOpen]);

  const handleConfirmSave = () => {
    if (!pendingSave) return;
    updateProfile(
      {
        ...pendingSave.fields,
        profileLocked: pendingSave.trackChanged ? lockAfterSave : isLocked
      },
      pendingSave.reseedDepartment
    );
    setPendingSave(null);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (typeof result !== 'string') throw new Error('Unreadable file');
        const json: unknown = JSON.parse(result);
        importRoutineBackup(json);
      } catch {
        setImportError('Invalid JSON file. Choose a backup previously exported from PolyRoutine.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-4xl space-y-8">
      {/* 1. Student Profile, 17-Department Track & Lock Control */}
      <section className="dusk-panel p-5 sm:p-8 space-y-6" aria-labelledby="profile-settings-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-rule">
          <div>
            <h1 id="profile-settings-heading" className="text-2xl font-display font-medium text-ink">
              Student profile and department track
            </h1>
            <p className="text-xs text-muted mt-1">
              All changes save automatically to your account. Lock your track to avoid accidental timetable edits.
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleProfileLock()}
            aria-pressed={isLocked}
            className={`dusk-btn dusk-btn--app shrink-0 self-start sm:self-auto whitespace-nowrap ${isLocked ? 'border-accent-2/50 text-accent-2' : ''
              }`}
          >
            {isLocked ? (
              <Unlock size={14} aria-hidden="true" />
            ) : (
              <Lock size={14} aria-hidden="true" />
            )}
            <span>{isLocked ? 'Allow edits' : 'Lock track'}</span>
          </button>
        </div>

        <ProfileSettingsForm
          key={profileFormKey}
          profile={profile}
          isLocked={isLocked}
          onRequestSave={(req) => {
            setLockAfterSave(req.trackChanged);
            setPendingSave(req);
          }}
        />
      </section>

      {/* 2. Portable JSON Backup & Reset */}
      <section className="dusk-panel p-5 sm:p-8 space-y-6" aria-labelledby="backup-settings-heading">
        <div className="pb-4 border-b border-rule">
          <h2 id="backup-settings-heading" className="text-xl font-display font-medium text-ink">
            Schedule backup and reset
          </h2>
          <p className="text-xs text-muted mt-1">
            Your progress syncs automatically across devices. Export or restore a JSON copy anytime if you want a personal archive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rule">
          <div className="py-4 sm:py-0 sm:pr-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-md font-display font-medium text-ink">Export backup (JSON)</h3>
              <p className="text-xs text-muted">
                Download your weekly timetable, subject codes, and task backlog to one archive file.
              </p>
            </div>
            <button
              type="button"
              onClick={exportRoutineBackup}
              className="dusk-btn dusk-btn--app w-full"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download backup file</span>
            </button>
          </div>

          <div className="pt-5 sm:pt-0 sm:pl-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-md font-display font-medium text-ink">Restore from backup</h3>
              <p className="text-xs text-muted">
                Load a previously exported PolyRoutine JSON file to replace your current slots and subjects.
              </p>
            </div>
            <div className="space-y-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                className="hidden"
                aria-label="Choose JSON backup file"
              />
              <button
                type="button"
                disabled={isLocked}
                onClick={() => fileInputRef.current?.click()}
                className="dusk-btn dusk-btn--app w-full"
              >
                <Upload size={14} aria-hidden="true" />
                <span>Choose JSON file</span>
              </button>
              <p className="min-h-[1lh] text-xs text-error" role="alert">
                {importError}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-medium text-ink">Reset department schedule</div>
            <p className="text-xs text-muted">
              Restore the initial 8 subjects and {activeDept.shortCode} {profile.shift} Shift weekly timetable.
            </p>
          </div>

          <button
            type="button"
            disabled={isLocked}
            onClick={() => setConfirmResetOpen(true)}
            className="dusk-btn dusk-btn--danger dusk-btn--app shrink-0 self-start sm:self-auto"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset default routine</span>
          </button>
        </div>
      </section>

      {/* 3. Support & Bug Report Contact */}
      <section className="dusk-panel p-5 sm:p-8" aria-labelledby="support-settings-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <h2 id="support-settings-heading" className="text-lg font-display font-medium text-ink">
              Support and feedback
            </h2>
            <p className="text-xs text-muted">
              Found a bug, wrong subject code, or shift issue? Email us anytime at{' '}
              <a
                href="mailto:johnsmith68268@gmail.com?subject=PolyRoutine%20Support"
                className="text-accent underline break-all"
              >
                johnsmith68268@gmail.com
              </a>
              .
            </p>
          </div>

          <a
            href="mailto:johnsmith68268@gmail.com?subject=PolyRoutine%20Support"
            className="dusk-btn dusk-btn--app shrink-0 self-start sm:self-auto no-underline whitespace-nowrap"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Email support</span>
          </a>
        </div>
      </section>

      {/* Confirmation Modal for Saving Profile / Changing Department */}
      <AnimatePresence>
        {pendingSave && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPendingSave(null);
            }}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="confirm-save-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: DUSK_EASE }}
              className="dusk-panel w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-rule">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle size={18} className="text-accent-2 shrink-0" aria-hidden="true" />
                  <h2 id="confirm-save-title" className="text-lg font-display font-medium text-ink">
                    Confirm profile update?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingSave(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink cursor-pointer shrink-0"
                  aria-label="Close confirmation dialog"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3 text-sm text-ink-2">
                {pendingSave.reseedDepartment ? (
                  <p className="leading-relaxed">
                    Saving this change will replace your current 8 subjects and 7-day timetable to match your newly selected department and shift.
                  </p>
                ) : (
                  <p className="leading-relaxed">
                    Are you sure you want to save these profile changes to your student account?
                  </p>
                )}

                {pendingSave.trackChanged && (
                  <dl className="m-0 divide-y divide-rule border-t border-b border-rule text-xs">
                    <div className="py-2.5 flex justify-between gap-3">
                      <dt className="text-muted">Current</dt>
                      <dd className="m-0 text-ink text-right">{pendingSave.previousLabel}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-3">
                      <dt className="text-muted">New</dt>
                      <dd className="m-0 text-accent-2 font-medium text-right">
                        {pendingSave.nextLabel}
                      </dd>
                    </div>
                  </dl>
                )}

                {pendingSave.trackChanged && (
                  <label className="flex items-start gap-2.5 p-3 rounded-[var(--radius-inner)] border border-rule bg-paper text-xs text-ink-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={lockAfterSave}
                      onChange={(e) => setLockAfterSave(e.target.checked)}
                      className="mt-0.5 accent-[var(--color-accent)]"
                    />
                    <span>Lock my academic track after saving so I do not overwrite it by mistake.</span>
                  </label>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-rule">
                <button
                  type="button"
                  onClick={() => setPendingSave(null)}
                  className="dusk-btn dusk-btn--app"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSave}
                  className="dusk-btn dusk-btn--primary dusk-btn--app"
                >
                  Confirm and save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal for Reset Default Routine */}
      <AnimatePresence>
        {confirmResetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setConfirmResetOpen(false);
            }}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="confirm-reset-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: DUSK_EASE }}
              className="dusk-panel w-full max-w-md p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-rule">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle size={18} className="text-error shrink-0" aria-hidden="true" />
                  <h2 id="confirm-reset-title" className="text-lg font-display font-medium text-ink">
                    Reset weekly timetable?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink cursor-pointer shrink-0"
                  aria-label="Close reset dialog"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-ink-2 leading-relaxed">
                This will overwrite your custom timetable slots and restore the baseline {activeDept.shortCode} ({profile.shift} Shift) schedule and subjects. Your XP, level, and completed tasks will stay safe.
              </p>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-rule">
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="dusk-btn dusk-btn--app"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetToDefaultRoutine(profile.departmentId, profile.shift);
                    setConfirmResetOpen(false);
                  }}
                  className="dusk-btn dusk-btn--danger dusk-btn--app"
                >
                  Confirm reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
