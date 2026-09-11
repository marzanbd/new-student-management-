import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import {
  User,
  LogOut,
  Shield,
  Cloud,
  CheckCircle2,
  Settings,
  Sun,
  Moon,
  Target
} from 'lucide-react';

export default function Profile() {
  const {
    user,
    loginWithGoogle,
    loginWithEmail,
    signupWithEmail,
    logoutUser,
    theme,
    setTheme,
    dailyGoal,
    saveDailyGoal,
    subjects,
    tasks,
    todayFocusMinutes
  } = useRoutine();

  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [goalInput, setGoalInput] = useState(dailyGoal);

  const handleGoogleAuth = async () => {
    setErrorMsg('');
    setLoading(true);
    const res = await loginWithGoogle();
    if (!res.success) setErrorMsg(res.error || 'Google login failed');
    setLoading(false);
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please fill in both email and password.');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    if (isSignUpMode) {
      const res = await signupWithEmail(email, password, displayName);
      if (!res.success) setErrorMsg(res.error);
    } else {
      const res = await loginWithEmail(email, password);
      if (!res.success) setErrorMsg(res.error);
    }
    setLoading(false);
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const val = Math.max(1, parseInt(goalInput) || 5);
    saveDailyGoal(val);
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6 fade-in max-w-3xl mx-auto">
      {/* ─── Header ─── */}
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <User size={28} className="text-indigo-500" />
          Account & Preferences
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Manage Firebase Cloud synchronization, daily goals, and appearance
        </p>
      </div>

      {!user ? (
        /* ─── Login / Sign-up Card ─── */
        <div className="glass-panel p-6 md:p-10 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="text-center max-w-sm mx-auto mb-8">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-indigo-500/25">
              <Shield size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              {isSignUpMode ? 'Create Student Account' : 'Sign in to PolyRoutine'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Sync your routine, subjects, and study progress in real-time with Firebase.
            </p>
          </div>

          <div className="max-w-md mx-auto space-y-5">
            {/* Google Sign-in Button */}
            <button
              onClick={handleGoogleAuth}
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-white font-bold text-sm shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center py-2">
              <div className="w-full border-t border-slate-200 dark:border-white/10" />
              <span className="absolute bg-white dark:bg-slate-900 px-3 text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                Or with Email
              </span>
            </div>

            {/* Error message */}
            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold text-center">
                {errorMsg}
              </div>
            )}

            {/* Email Form */}
            <form onSubmit={handleEmailAuth} className="space-y-3.5">
              {isSignUpMode && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Shakil Ahmed"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="student@polytechnic.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3.5 text-sm cursor-pointer disabled:opacity-50"
              >
                {loading
                  ? 'Connecting to Firebase...'
                  : isSignUpMode
                  ? 'Create Account'
                  : 'Sign In'}
              </button>
            </form>

            {/* Toggle Mode */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsSignUpMode(!isSignUpMode);
                  setErrorMsg('');
                }}
                className="text-xs font-bold text-indigo-500 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                {isSignUpMode
                  ? 'Already have an account? Sign In here'
                  : "Don't have an account? Create one now"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ─── Logged In Profile Card & Settings ─── */
        <div className="space-y-6">
          {/* User Profile Banner */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="Avatar"
                  className="w-20 h-20 rounded-3xl object-cover ring-4 ring-indigo-500/20 shadow-md"
                />
              ) : (
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-indigo-500/25">
                  {(user.displayName || user.email || 'S')[0].toUpperCase()}
                </div>
              )}

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    {user.displayName || 'Polytechnic Student'}
                  </h3>
                  <span className="p-0.5 rounded-full bg-emerald-500 text-white" title="Verified Account">
                    <CheckCircle2 size={14} />
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {user.email}
                </p>
                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold border border-emerald-500/20">
                  <Cloud size={13} /> Synced to Firestore: myroutine-a0151
                </div>
              </div>
            </div>

            <button
              onClick={logoutUser}
              className="btn-secondary text-xs text-rose-500 hover:bg-rose-500/10 border-rose-500/20 cursor-pointer self-start sm:self-auto"
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>

          {/* Quick Stats Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-2xl text-center">
              <span className="text-xs font-bold text-slate-400">Total Subjects</span>
              <div className="text-2xl font-black text-indigo-500 mt-1">{subjects.length}</div>
            </div>
            <div className="glass-panel p-4 rounded-2xl text-center">
              <span className="text-xs font-bold text-slate-400">Backlog Tasks</span>
              <div className="text-2xl font-black text-purple-500 mt-1">{tasks.length}</div>
            </div>
            <div className="glass-panel p-4 rounded-2xl text-center">
              <span className="text-xs font-bold text-slate-400">Focus Time</span>
              <div className="text-2xl font-black text-emerald-500 mt-1">{todayFocusMinutes}m</div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Settings size={18} className="text-indigo-500" /> Preferences
            </h4>

            {/* Theme Toggle Option */}
            <div className="flex items-center justify-between py-2 border-b border-slate-200/60 dark:border-white/10">
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  {theme === 'dark' ? <Moon size={16} className="text-indigo-400" /> : <Sun size={16} className="text-amber-500" />}
                  Theme Mode
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch between Dark Glass and Crisp Light Glass
                </p>
              </div>

              <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
                <button
                  onClick={() => setTheme('light')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    theme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    theme === 'dark' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>

            {/* Daily Goal Target */}
            <form onSubmit={handleSaveGoal} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Target size={16} className="text-indigo-500" /> Daily Target Goal
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Set how many study tasks you aim to complete every day
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="w-20 text-center font-mono font-bold"
                />
                <button type="submit" className="btn-primary text-xs py-2 px-3 cursor-pointer">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
