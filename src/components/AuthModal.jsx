import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import confetti from 'canvas-confetti';
import {
  X,
  Lock,
  Mail,
  User,
  Building,
  ArrowRight,
  Sun,
  Moon,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS
} from '../data/polytechnicData';

export default function AuthModal({ isOpen, onClose, initialTab = 'signin' }) {
  const { login, signup, googleLogin, switchViewMode, setIsGeneratorOpen } = useRoutine();
  const [tab, setTab] = useState(initialTab);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Sign up state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [department, setDepartment] = useState('Computer Science & Technology (CST)');
  const [semester, setSemester] = useState('4th Semester');
  const [shift, setShift] = useState('morning');
  const [polytechnic, setPolytechnic] = useState('Dhaka Polytechnic Institute');

  if (!isOpen) return null;

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!loginEmail.trim() || !loginPassword) {
      setErrorMessage('ইমেইল এবং পাসওয়ার্ড দুটিই পূরণ করুন। (Please enter both email and password)');
      return;
    }

    setIsLoading(true);
    try {
      await login(loginEmail.trim(), loginPassword);
      setIsLoading(false);
      triggerCelebration();
      onClose();
      switchViewMode('app');
    } catch (err) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'লগইন ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsLoading(true);
    try {
      await googleLogin();
      setIsLoading(false);
      triggerCelebration();
      onClose();
      switchViewMode('app');
    } catch (err) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'Google Sign-In failed.');
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('অনুগ্রহ করে সঠিক ইমেইল এড্রেস লিখুন।');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }

    setIsLoading(true);
    try {
      await signup({
        name: name.trim(),
        email: email.trim(),
        password,
        department,
        semester,
        shift,
        polytechnic: polytechnic.trim() || 'Polytechnic Institute'
      });
      setIsLoading(false);
      triggerCelebration();
      onClose();
      switchViewMode('app');
      setTimeout(() => setIsGeneratorOpen(true), 350);
    } catch (err) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="clean-card w-full max-w-md p-5 sm:p-6 space-y-4 relative bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-card-hover)] transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X size={16} />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-sm flex items-center justify-center mx-auto mb-1.5 shadow-sm">
            PR
          </div>
          <h3 className="text-lg font-bold text-[var(--text-main)]">
            {tab === 'signin' ? 'Welcome to PolyRoutine' : 'Create Polytechnic Account'}
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            {tab === 'signin'
              ? 'Access your daily schedule, shifts, and focus workstation'
              : 'Configure your polytechnic department, shift, and study routine'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
          <button
            type="button"
            onClick={() => {
              setTab('signin');
              setErrorMessage('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              tab === 'signin'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            Sign In (লগইন)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('signup');
              setErrorMessage('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              tab === 'signup'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            Create Account (রেজিস্ট্রেশন)
          </button>
        </div>

        {/* Inline Error Message */}
        {errorMessage && (
          <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle size={14} className="shrink-0" />
            <span className="flex-1 text-[11px] font-medium">{errorMessage}</span>
          </div>
        )}

        {/* Sign In Tab */}
        {tab === 'signin' && (
          <div className="space-y-3">
            {/* Google Sign In */}
            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="w-full py-2.5 px-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--surface-border-strong)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center justify-center text-[10px] text-[var(--text-subtle)] uppercase tracking-wider my-2">
              <span className="w-full border-t border-[var(--surface-border)]" />
              <span className="bg-[var(--surface-card)] px-2 shrink-0">or with email</span>
              <span className="w-full border-t border-[var(--surface-border)]" />
            </div>

            <form onSubmit={handleSignIn} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Mail size={15} />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="student@gmail.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Lock size={15} />
                  </div>
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer p-0.5"
                    title={showLoginPassword ? 'Hide password' : 'Show password'}
                  >
                    {showLoginPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full py-2.5 text-xs font-semibold cursor-pointer mt-1 disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                <span>{isLoading ? 'Signing In...' : 'Sign In to Workstation'}</span>
                <ArrowRight size={13} />
              </button>
            </form>
          </div>
        )}

        {/* Sign Up Tab */}
        {tab === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Full Name (পূর্ণ নাম)
              </label>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                  <User size={15} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tanvir Ahmed"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
                >
                  {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
                    <option key={tech.id} value={tech.name}>
                      {tech.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
                >
                  {SEMESTERS.map((sem, idx) => (
                    <option key={idx} value={sem}>
                      {sem.replace(' (Industrial Attachment)', '')}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Shift Selector */}
            <div>
              <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                College Shift
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShift('morning')}
                  className={`py-1.5 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    shift === 'morning'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                      : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                  }`}
                >
                  <Sun size={12} />
                  <span>1st Shift (Morning)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShift('day')}
                  className={`py-1.5 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    shift === 'day'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                      : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                  }`}
                >
                  <Moon size={12} />
                  <span>2nd Shift (Day)</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Polytechnic Institute
              </label>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                  <Building size={15} />
                </div>
                <input
                  type="text"
                  list="auth-modal-institutes-list"
                  placeholder="e.g. Dhaka Polytechnic Institute"
                  value={polytechnic}
                  onChange={(e) => setPolytechnic(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                <datalist id="auth-modal-institutes-list">
                  {POLYTECHNIC_INSTITUTES.map((inst, idx) => (
                    <option key={idx} value={inst} />
                  ))}
                </datalist>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Email Address
              </label>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="student@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Password (Min 6 chars)
              </label>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                  <Lock size={15} />
                </div>
                <input
                  type={showSignupPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                <button
                  type="button"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer p-0.5"
                  title={showSignupPassword ? 'Hide password' : 'Show password'}
                >
                  {showSignupPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-2.5 text-xs font-semibold cursor-pointer mt-2 disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              <span>{isLoading ? 'Creating Account...' : 'Create Account & Setup Routine'}</span>
              <ArrowRight size={13} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
