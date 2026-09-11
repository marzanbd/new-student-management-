import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Mail,
  Lock,
  User,
  Building,
  GraduationCap,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ChevronDown
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS
} from '../data/polytechnicData';

export default function AuthPage({ onBackToHome }) {
  const {
    theme,
    setTheme,
    authPageTab,
    setAuthPageTab,
    login,
    signup,
    googleLogin,
    switchViewMode,
    setIsGeneratorOpen
  } = useRoutine();

  const [tab, setTab] = useState(authPageTab || 'signin');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign In States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Sign Up States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [department, setDepartment] = useState('Computer Science & Technology (CST)');
  const [semester, setSemester] = useState('4th Semester');
  const [shift, setShift] = useState('morning');
  const [polytechnic, setPolytechnic] = useState('Dhaka Polytechnic Institute');

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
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
      switchViewMode('app');
    } catch (err) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'লগইন ব্যর্থ হয়েছে। আপনার ইমেইল ও পাসওয়ার্ড যাচাই করুন।');
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsLoading(true);
    try {
      await googleLogin();
      setIsLoading(false);
      triggerCelebration();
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
      setErrorMessage('অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন। (Please enter your full name)');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('অনুগ্রহ করে সঠিক ইমেইল এড্রেস লিখুন। (Please enter a valid email)');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে। (Password must be at least 6 characters)');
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
      // Switch to workstation and immediately launch the 6-step questionnaire wizard
      switchViewMode('app');
      setTimeout(() => {
        setIsGeneratorOpen(true);
      }, 350);
    } catch (err) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'অ্যাকাউন্ট তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex flex-col antialiased selection:bg-slate-800 selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Top Bar */}
      <header className="px-4 sm:px-8 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-card)]/50 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </button>
          <span className="hidden sm:inline-block text-[var(--surface-border-strong)]">|</span>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-xs flex items-center justify-center shadow-xs">
              PR
            </div>
            <span className="font-heading font-bold text-sm tracking-tight text-[var(--text-main)]">
              PolyRoutine
            </span>
            <span className="hidden md:inline-block badge-minimal text-[10px] font-mono">
              BTEB Workstation
            </span>
          </div>
        </div>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Visual Polytechnic Architecture Showcase (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex lg:col-span-5 flex-col space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-minimal text-xs font-mono">
                <Sparkles size={12} className="text-amber-400" />
                <span>POLYTECHNIC ENGINE</span>
              </div>
              <h1 className="text-3xl font-extrabold text-[var(--text-main)] tracking-tight leading-tight">
                Your Academic Routine, Engineered with Precision.
              </h1>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Log in or create your student profile to access automated shift timetables, class notes parsing, and daily study goal tracking.
              </p>
            </div>

            {/* Shift Feature Cards */}
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] space-y-1 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[var(--text-main)] flex items-center gap-1.5">
                    <Sun size={13} className="text-amber-500" />
                    <span>1st Shift Architecture</span>
                  </span>
                  <span className="pill-code text-[10px]">Morning</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Classes 08:00 AM – 01:15 PM with afternoon practical labs and evening study.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] space-y-1 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[var(--text-main)] flex items-center gap-1.5">
                    <Moon size={13} className="text-indigo-400" />
                    <span>2nd Shift Architecture</span>
                  </span>
                  <span className="pill-code text-[10px]">Day</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Dawn deep work sessions with campus classes 01:30 PM – 06:00 PM.
                </p>
              </div>
            </div>

            {/* Checkpoints */}
            <div className="space-y-2 text-xs text-[var(--text-muted)] pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                <span>Automated questionnaire builds your tailored timetable</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                <span>100% offline campus mode + Google Cloud Firestore sync</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                <span>Supports all 17 engineering departments across Bangladesh</span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="p-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)]/70 text-xs italic text-[var(--text-muted)]">
              "Creating my routine took less than a minute. The 5-hour study target kept my GPA above 3.90."
              <div className="font-bold not-italic text-[var(--text-main)] mt-1.5 text-[11px]">
                — Rakib Hasan, CST, Dhaka Polytechnic Institute
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dedicated Auth Card (Sign In & Sign Up) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 w-full max-w-md mx-auto"
          >
            <div className="clean-card p-6 sm:p-8 space-y-5 bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-2xl relative">
              {/* Card Header & Tab Switcher */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[var(--text-main)] tracking-tight">
                      {tab === 'signin' ? 'Sign In to Workstation' : 'Create Polytechnic Account'}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {tab === 'signin'
                        ? 'Enter your credentials to access your daily schedule'
                        : 'Register to automatically generate your shift timetable'}
                    </p>
                  </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('signin');
                      setAuthPageTab('signin');
                      setErrorMessage('');
                    }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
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
                      setAuthPageTab('signup');
                      setErrorMessage('');
                    }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      tab === 'signup'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    Create Account (রেজিস্ট্রেশন)
                  </button>
                </div>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2.5">
                  <AlertCircle size={15} className="shrink-0" />
                  <span className="flex-1 text-[11px] font-medium">{errorMessage}</span>
                </div>
              )}

              {/* Google Sign In Button */}
              <button
                type="button"
                disabled={isLoading}
                onClick={handleGoogleSignIn}
                className="w-full py-2.5 px-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--surface-border-strong)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-50 shadow-xs"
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

              <div className="relative flex items-center justify-center text-[10px] text-[var(--text-subtle)] uppercase tracking-wider my-1">
                <span className="w-full border-t border-[var(--surface-border)]" />
                <span className="bg-[var(--surface-card)] px-3 shrink-0">or with email</span>
                <span className="w-full border-t border-[var(--surface-border)]" />
              </div>

              {/* ----------------- SIGN IN FORM ----------------- */}
              {tab === 'signin' && (
                <form onSubmit={handleSignIn} className="space-y-4">
                  {/* Email Input */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                      Email Address (ইমেইল এড্রেস)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <Mail size={16} />
                      </div>
                      <input
                        type="email"
                        required
                        placeholder="student@gmail.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Password Input with Show/Hide Eye Toggle */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                      Password (পাসওয়ার্ড)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <Lock size={16} />
                      </div>
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors p-1"
                        title={showLoginPassword ? 'Hide password' : 'Show password'}
                      >
                        {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary w-full py-3 text-xs sm:text-sm font-bold cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-3"
                  >
                    <span>{isLoading ? 'Signing In...' : 'Sign In to Workstation'}</span>
                    <ArrowRight size={15} />
                  </button>

                  <div className="text-center pt-1">
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Don't have an account yet?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setTab('signup');
                          setAuthPageTab('signup');
                          setErrorMessage('');
                        }}
                        className="text-[var(--text-main)] font-semibold underline cursor-pointer hover:opacity-80"
                      >
                        Create one here
                      </button>
                    </p>
                  </div>
                </form>
              )}

              {/* ----------------- SIGN UP FORM ----------------- */}
              {tab === 'signup' && (
                <form onSubmit={handleSignUp} className="space-y-3.5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Full Name (পূর্ণ নাম)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <User size={16} />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tanvir Ahmed"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Department & Semester */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                        Department (টেকনোলজি)
                      </label>
                      <div className="relative flex items-center">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                          <GraduationCap size={16} />
                        </div>
                        <select
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer appearance-none"
                        >
                          {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
                            <option key={tech.id} value={tech.name}>
                              {tech.shortName}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-muted)]">
                          <ChevronDown size={14} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                        Semester (পর্ব)
                      </label>
                      <div className="relative flex items-center">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                          <BookOpen size={16} />
                        </div>
                        <select
                          value={semester}
                          onChange={(e) => setSemester(e.target.value)}
                          className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer appearance-none"
                        >
                          {SEMESTERS.map((sem, idx) => (
                            <option key={idx} value={sem}>
                              {sem.replace(' (Industrial Attachment)', '')}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-muted)]">
                          <ChevronDown size={14} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shift Selection */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      College Shift (শিফট)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setShift('morning')}
                        className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          shift === 'morning'
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                            : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                        }`}
                      >
                        <Sun size={14} className="shrink-0" />
                        <div className="text-left leading-tight">
                          <div>1st Shift</div>
                          <div className="text-[10px] opacity-75">08:00 AM – 01:15 PM</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShift('day')}
                        className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          shift === 'day'
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                            : 'border-[var(--surface-border)] bg-[var(--bg-base)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
                        }`}
                      >
                        <Moon size={14} className="shrink-0" />
                        <div className="text-left leading-tight">
                          <div>2nd Shift</div>
                          <div className="text-[10px] opacity-75">01:30 PM – 06:00 PM</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Polytechnic Institute */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Polytechnic Institute (ইনস্টিটিউট)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <Building size={16} />
                      </div>
                      <input
                        type="text"
                        list="auth-page-institutes"
                        placeholder="e.g. Dhaka Polytechnic Institute"
                        value={polytechnic}
                        onChange={(e) => setPolytechnic(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                      <datalist id="auth-page-institutes">
                        {POLYTECHNIC_INSTITUTES.map((inst, idx) => (
                          <option key={idx} value={inst} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Email Address (ইমেইল এড্রেস)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <Mail size={16} />
                      </div>
                      <input
                        type="email"
                        required
                        placeholder="student@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                      Password (পাসওয়ার্ড - কমপক্ষে ৬ অক্ষর)
                    </label>
                    <div className="relative flex items-center">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                        <Lock size={16} />
                      </div>
                      <input
                        type={showSignupPassword ? 'text' : 'password'}
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPassword(!showSignupPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors p-1"
                        title={showSignupPassword ? 'Hide password' : 'Show password'}
                      >
                        {showSignupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary w-full py-3 text-xs sm:text-sm font-bold cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-3"
                  >
                    <span>{isLoading ? 'Creating Account...' : 'Create Account & Setup Routine'}</span>
                    <ArrowRight size={15} />
                  </button>

                  <div className="text-center pt-1">
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setTab('signin');
                          setAuthPageTab('signin');
                          setErrorMessage('');
                        }}
                        className="text-[var(--text-main)] font-semibold underline cursor-pointer hover:opacity-80"
                      >
                        Sign in here
                      </button>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
