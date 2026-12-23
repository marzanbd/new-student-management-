import { useState, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { POLYTECHNIC_DEPARTMENTS, POLYTECHNIC_SEMESTERS, getDepartmentById } from '../data/departments';
import { POLYTECHNIC_INSTITUTES } from '../data/institutes';
import { Loader2, LogOut, ShieldCheck, X } from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';
import type { CampusShift } from '../types/routine';

export interface AuthModalOptions {
  tab?: 'signin' | 'signup';
  departmentId?: string;
  shift?: CampusShift;
  notice?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  initialTab?: 'signin' | 'signup';
  initialDepartmentId?: string;
  initialShift?: CampusShift;
  notice?: string;
  onClose: () => void;
}

const NAME_REGEX = /^[a-zA-Z\s.'-]{3,60}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5zm11.5 7.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9zM5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9zm6.4 8.7c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
      />
    </svg>
  );
}

interface AuthDialogBodyProps {
  initialTab: 'signin' | 'signup';
  initialDepartmentId: string;
  initialShift: CampusShift;
  notice?: string;
  onClose: () => void;
}

function AuthDialogBody({
  initialTab,
  initialDepartmentId,
  initialShift,
  notice,
  onClose
}: AuthDialogBodyProps) {
  const { currentUser, login, signup, googleLogin, completeOnboarding, logout } = useRoutine();
  const isOnboarding = Boolean(currentUser?.needsOnboarding);

  const [tab, setTab] = useState<'signin' | 'signup'>(initialTab);
  const [submitting, setSubmitting] = useState<'google' | 'signin' | 'signup' | 'onboarding' | null>(null);
  const [formError, setFormError] = useState('');

  // Sign in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign up & onboarding academic fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [departmentId, setDepartmentId] = useState(initialDepartmentId);
  const [semester, setSemester] = useState<string>('4th Semester');
  const [shift, setShift] = useState<CampusShift>(initialShift);
  const [polytechnic, setPolytechnic] = useState(POLYTECHNIC_INSTITUTES[0]);

  const selectedDept = getDepartmentById(departmentId);

  const handleGoogleAuth = async () => {
    setFormError('');
    setSubmitting('google');
    const result = await googleLogin();
    setSubmitting(null);
    if (!result.ok) {
      setFormError(result.error || 'Google sign-in could not complete.');
      return;
    }
    if (!result.needsOnboarding) {
      onClose();
    }
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !loginPassword) {
      setFormError('Enter both your email address and password.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFormError('Enter a valid email address.');
      return;
    }
    setSubmitting('signin');
    const result = await login(trimmedEmail, loginPassword);
    setSubmitting(null);
    if (!result.ok) {
      setFormError(result.error || 'Email address or password is incorrect.');
      return;
    }
    if (!result.needsOnboarding) {
      onClose();
    }
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      setFormError('Enter your full name, email address, and password to continue.');
      return;
    }
    if (!NAME_REGEX.test(trimmedName)) {
      setFormError('Enter a valid full name (at least 3 letters, no numbers or random symbols).');
      return;
    }
    if (!POLYTECHNIC_INSTITUTES.includes(polytechnic)) {
      setFormError('Select a valid polytechnic institute from the list.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFormError('Enter a valid email address (e.g., name@example.com).');
      return;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }
    setSubmitting('signup');
    const result = await signup({
      name: trimmedName,
      email: trimmedEmail,
      password,
      departmentId,
      semester,
      shift,
      polytechnic
    });
    setSubmitting(null);
    if (!result.ok) {
      setFormError(result.error || 'Could not create your account.');
      return;
    }
    onClose();
  };

  const handleCompleteOnboarding = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!POLYTECHNIC_INSTITUTES.includes(polytechnic)) {
      setFormError('Select a valid polytechnic institute from the list.');
      return;
    }
    setSubmitting('onboarding');
    const ok = await completeOnboarding({
      departmentId,
      semester,
      shift,
      polytechnic
    });
    setSubmitting(null);
    if (ok) {
      onClose();
    }
  };

  const handleSwitchAccount = async () => {
    await logout();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.28, ease: DUSK_EASE }}
      className="dusk-panel w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
    >
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-rule">
        <div className="space-y-1 min-w-0">
          <h2 id="auth-modal-title" className="text-xl font-display font-medium text-ink">
            {isOnboarding
              ? 'Finish your student setup'
              : tab === 'signin'
              ? 'Sign in to PolyRoutine'
              : 'Create student account'}
          </h2>
          <p className="text-xs text-muted leading-relaxed">
            {isOnboarding
              ? 'Select your polytechnic department and shift so we generate your 7-day timetable.'
              : tab === 'signin'
              ? 'An account is required to open the workstation and save your routine.'
              : 'All 17 BTEB Diploma departments, 8 semesters, and 1st or 2nd shift schedules.'}
          </p>
        </div>

        {!isOnboarding && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-paper-3 text-ink hover:border-muted cursor-pointer shrink-0"
            aria-label="Close sign in dialog"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {notice && !isOnboarding && (
        <div className="flex items-start gap-2.5 p-3 rounded-[var(--radius-inner)] border border-rule bg-paper text-xs text-ink-2">
          <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {isOnboarding && currentUser ? (
        <form onSubmit={handleCompleteOnboarding} className="space-y-4" noValidate>
          <div className="flex items-center justify-between gap-3 p-3 rounded-[var(--radius-inner)] border border-rule bg-paper">
            <div className="flex items-center gap-3 min-w-0">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover border border-rule shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="w-9 h-9 rounded-full bg-accent text-accent-ink font-semibold text-sm inline-flex items-center justify-center shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{currentUser.name}</p>
                <p className="text-xs text-muted truncate">{currentUser.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSwitchAccount}
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink bg-transparent border-0 cursor-pointer shrink-0"
            >
              <LogOut size={13} aria-hidden="true" />
              <span>Switch</span>
            </button>
          </div>

          <div className="space-y-1">
            <label htmlFor="onboard-dept" className="block text-xs text-ink-2">
              Engineering department (all 17 BTEB technologies)
            </label>
            <select
              id="onboard-dept"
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
            <p className="text-[11px] text-muted">
              Loads 8 {selectedDept.shortCode} subjects and custom lab slots automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="onboard-sem" className="block text-xs text-ink-2">
                Semester
              </label>
              <select
                id="onboard-sem"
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
              <span className="block text-xs text-ink-2">Campus shift</span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-[var(--radius-inner)] border border-rule bg-paper">
                <button
                  type="button"
                  onClick={() => setShift('1st')}
                  aria-pressed={shift === '1st'}
                  className={`py-2 rounded-[8px] text-xs font-medium border-0 cursor-pointer transition-colors ${
                    shift === '1st' ? 'bg-accent text-accent-ink' : 'bg-transparent text-muted hover:text-ink'
                  }`}
                >
                  1st Shift
                </button>
                <button
                  type="button"
                  onClick={() => setShift('2nd')}
                  aria-pressed={shift === '2nd'}
                  className={`py-2 rounded-[8px] text-xs font-medium border-0 cursor-pointer transition-colors ${
                    shift === '2nd' ? 'bg-accent text-accent-ink' : 'bg-transparent text-muted hover:text-ink'
                  }`}
                >
                  2nd Shift
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="onboard-inst" className="block text-xs text-ink-2">
              Polytechnic institute
            </label>
            <select
              id="onboard-inst"
              value={polytechnic}
              onChange={(e) => setPolytechnic(e.target.value)}
              className="dusk-input"
            >
              {POLYTECHNIC_INSTITUTES.map((inst) => (
                <option key={inst} value={inst}>
                  {inst}
                </option>
              ))}
            </select>
          </div>

          <p className="min-h-[1lh] text-xs text-error" role="alert">
            {formError}
          </p>

          <button
            type="submit"
            disabled={Boolean(submitting)}
            aria-busy={submitting === 'onboarding'}
            className="dusk-btn dusk-btn--primary w-full whitespace-nowrap"
          >
            {submitting === 'onboarding' && (
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            )}
            <span>
              {submitting === 'onboarding'
                ? 'Saving…'
                : `Save ${selectedDept.shortCode} setup`}
            </span>
          </button>
        </form>
      ) : (
        <>
          {/* Mode Switcher */}
          <div
            className="grid grid-cols-2 p-1 rounded-full border border-rule bg-paper"
            role="tablist"
            aria-label="Authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'signin'}
              onClick={() => {
                setTab('signin');
                setFormError('');
              }}
              className={`py-2 rounded-full text-xs font-medium border-0 cursor-pointer transition-colors ${
                tab === 'signin'
                  ? 'bg-accent text-accent-ink'
                  : 'bg-transparent text-muted hover:text-ink'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'signup'}
              onClick={() => {
                setTab('signup');
                setFormError('');
              }}
              className={`py-2 rounded-full text-xs font-medium border-0 cursor-pointer transition-colors ${
                tab === 'signup'
                  ? 'bg-accent text-accent-ink'
                  : 'bg-transparent text-muted hover:text-ink'
              }`}
            >
              Create account
            </button>
          </div>

          {tab === 'signin' ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={Boolean(submitting)}
                aria-busy={submitting === 'google'}
                className="dusk-btn dusk-btn--primary w-full"
              >
                {submitting === 'google' ? (
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                ) : (
                  <GoogleMark />
                )}
                <span>
                  {submitting === 'google' ? 'Connecting to Google…' : 'Continue with Google'}
                </span>
              </button>

              <div className="pt-3 border-t border-rule text-xs text-muted">
                Or sign in with your registered email and password
              </div>

              <form onSubmit={handleSignIn} className="space-y-3" noValidate>
                <div className="space-y-1">
                  <label htmlFor="auth-login-email" className="block text-xs text-ink-2">
                    Email address (required)
                  </label>
                  <input
                    id="auth-login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    placeholder="you@polytechnic.edu.bd"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="auth-login-password" className="block text-xs text-ink-2">
                    Password (required)
                  </label>
                  <input
                    id="auth-login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    aria-required="true"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <p className="min-h-[1lh] text-xs text-error" role="alert">
                  {formError}
                </p>

                <button
                  type="submit"
                  disabled={Boolean(submitting)}
                  aria-busy={submitting === 'signin'}
                  className="dusk-btn w-full whitespace-nowrap"
                >
                  {submitting === 'signin' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                      <span>Signing in…</span>
                    </>
                  ) : (
                    <span>Sign in</span>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={Boolean(submitting)}
                aria-busy={submitting === 'google'}
                className="dusk-btn w-full"
              >
                {submitting === 'google' ? (
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                ) : (
                  <GoogleMark />
                )}
                <span>
                  {submitting === 'google' ? 'Connecting to Google…' : 'Sign up with Google'}
                </span>
              </button>

              <div className="pt-3 border-t border-rule text-xs text-muted">
                Or create an account with your department and shift
              </div>

              <form onSubmit={handleSignUp} className="space-y-3" noValidate>
                <div className="space-y-1">
                  <label htmlFor="auth-signup-name" className="block text-xs text-ink-2">
                    Full name (required)
                  </label>
                  <input
                    id="auth-signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    placeholder="Tanvir Ahmed"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="auth-signup-dept" className="block text-xs text-ink-2">
                    Department (17 BTEB technologies)
                  </label>
                  <select
                    id="auth-signup-dept"
                    name="departmentId"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="auth-signup-sem" className="block text-xs text-ink-2">
                      Semester
                    </label>
                    <select
                      id="auth-signup-sem"
                      name="semester"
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
                    <span className="block text-xs text-ink-2">Campus shift</span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-[var(--radius-inner)] border border-rule bg-paper">
                      <button
                        type="button"
                        onClick={() => setShift('1st')}
                        aria-pressed={shift === '1st'}
                        className={`py-2 rounded-[8px] text-xs font-medium border-0 cursor-pointer transition-colors ${
                          shift === '1st'
                            ? 'bg-accent text-accent-ink'
                            : 'bg-transparent text-muted hover:text-ink'
                        }`}
                      >
                        1st Shift
                      </button>
                      <button
                        type="button"
                        onClick={() => setShift('2nd')}
                        aria-pressed={shift === '2nd'}
                        className={`py-2 rounded-[8px] text-xs font-medium border-0 cursor-pointer transition-colors ${
                          shift === '2nd'
                            ? 'bg-accent text-accent-ink'
                            : 'bg-transparent text-muted hover:text-ink'
                        }`}
                      >
                        2nd Shift
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-muted">
                  {shift === '1st'
                    ? '1st Shift campus hours: 08:00 to 13:15 with afternoon deep study.'
                    : '2nd Shift campus hours: 13:30 to 18:00 with morning deep study.'}
                </p>

                <div className="space-y-1">
                  <label htmlFor="auth-signup-institute" className="block text-xs text-ink-2">
                    Polytechnic institute
                  </label>
                  <select
                    id="auth-signup-institute"
                    name="polytechnic"
                    value={polytechnic}
                    onChange={(e) => setPolytechnic(e.target.value)}
                    className="dusk-input"
                  >
                    {POLYTECHNIC_INSTITUTES.map((inst) => (
                      <option key={inst} value={inst}>
                        {inst}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="auth-signup-email" className="block text-xs text-ink-2">
                    Email address (required)
                  </label>
                  <input
                    id="auth-signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="auth-signup-password" className="block text-xs text-ink-2">
                    Password (min 6 characters)
                  </label>
                  <input
                    id="auth-signup-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    minLength={6}
                    placeholder="Choose a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="dusk-input"
                  />
                </div>

                <p className="min-h-[1lh] text-xs text-error" role="alert">
                  {formError}
                </p>

                <button
                  type="submit"
                  disabled={Boolean(submitting)}
                  aria-busy={submitting === 'signup'}
                  className="dusk-btn dusk-btn--primary w-full whitespace-nowrap"
                >
                  {submitting === 'signup' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                      <span>Creating…</span>
                    </>
                  ) : (
                    <span>Create {selectedDept.shortCode} account</span>
                  )}
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}

export default function AuthModal({
  isOpen,
  initialTab = 'signin',
  initialDepartmentId = 'cst',
  initialShift = '2nd',
  notice,
  onClose
}: AuthModalProps) {
  const { currentUser } = useRoutine();
  const isOnboarding = Boolean(currentUser?.needsOnboarding);

  useEffect(() => {
    if (!isOpen || isOnboarding) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isOnboarding, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[var(--z-modal)] grid place-items-center p-3 sm:p-4 bg-scrim"
          role="presentation"
          onClick={(e) => {
            if (!isOnboarding && e.target === e.currentTarget) onClose();
          }}
        >
          <AuthDialogBody
            key={`${initialTab}-${initialDepartmentId}-${initialShift}-${isOnboarding ? 'onboard' : 'auth'}`}
            initialTab={initialTab}
            initialDepartmentId={initialDepartmentId}
            initialShift={initialShift}
            notice={notice}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}