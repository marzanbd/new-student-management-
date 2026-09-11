import { useState } from 'react';
import { useRoutine } from '../context/useRoutine';
import { X, Lock, Mail, User, Building, Zap, ArrowRight } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const { login, signup, demoLogin, googleLogin } = useRoutine();
  const [tab, setTab] = useState('signin'); // 'signin' or 'signup'

  // Sign in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign up state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('Computer Science & Technology (CST)');
  const [semester, setSemester] = useState('4th Semester');
  const [polytechnic, setPolytechnic] = useState('Dhaka Polytechnic Institute');

  if (!isOpen) return null;

  const handleSignIn = (e) => {
    e.preventDefault();
    const success = login(loginEmail || 'student@polyroutine.com', loginPassword || 'password123');
    if (success) onClose();
  };

  const handleDemoSignIn = () => {
    demoLogin();
    onClose();
  };

  const handleGoogleSignIn = () => {
    googleLogin();
    onClose();
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    const success = signup({
      name,
      email,
      password,
      department,
      semester,
      polytechnic
    });
    if (success) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="clean-card w-full max-w-md p-6 space-y-5 relative bg-[var(--surface-card)] border-white/20 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-sm flex items-center justify-center mx-auto mb-2">
            PR
          </div>
          <h3 className="text-lg font-bold text-[var(--text-main)]">
            {tab === 'signin' ? 'Welcome to PolyRoutine' : 'Create Polytechnic Account'}
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            {tab === 'signin'
              ? 'Sign in to access your semester schedule and focus workspace'
              : 'Setup your department, semester, and personal study hub'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
          <button
            type="button"
            onClick={() => setTab('signin')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              tab === 'signin'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setTab('signup')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              tab === 'signup'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* 1-Click Instant Demo Login Banner (Prominent in Sign In) */}
        {tab === 'signin' && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDemoSignIn}
              className="w-full py-2.5 px-4 rounded-xl bg-white text-black font-semibold text-xs flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all shadow-sm cursor-pointer"
            >
              <Zap size={14} className="fill-black text-black" />
              <span>⚡ 1-Click Demo Login (CST 4th Sem)</span>
            </button>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-2.5 px-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-white/30 text-xs font-medium text-[var(--text-main)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
              <span className="bg-[var(--surface-card)] px-2 shrink-0">or use email credentials</span>
              <span className="w-full border-t border-[var(--surface-border)]" />
            </div>

            <form onSubmit={handleSignIn} className="space-y-3">
              <div>
                <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    placeholder="student@polyroutine.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="input-minimal w-full pl-8"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                  <input
                    type="password"
                    placeholder="password123"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="input-minimal w-full pl-8"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-secondary w-full py-2.5 text-xs font-semibold cursor-pointer"
              >
                <span>Sign In to Workstation</span>
                <ArrowRight size={13} />
              </button>
            </form>
          </div>
        )}

        {/* Sign Up Form */}
        {tab === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-3">
            <div>
              <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                Full Name
              </label>
              <div className="relative">
                <User size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                <input
                  type="text"
                  required
                  placeholder="e.g. John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-minimal w-full pl-8"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="input-minimal w-full text-xs"
                >
                  <option value="Computer Science & Technology (CST)">Computer (CST)</option>
                  <option value="Civil Technology">Civil Technology</option>
                  <option value="Electrical Technology">Electrical Technology</option>
                  <option value="Mechanical Technology">Mechanical Technology</option>
                  <option value="Electronics Technology">Electronics Technology</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="input-minimal w-full text-xs"
                >
                  <option value="1st Semester">1st Semester</option>
                  <option value="2nd Semester">2nd Semester</option>
                  <option value="3rd Semester">3rd Semester</option>
                  <option value="4th Semester">4th Semester (Current)</option>
                  <option value="5th Semester">5th Semester</option>
                  <option value="6th Semester">6th Semester</option>
                  <option value="7th Semester">7th Semester</option>
                  <option value="8th Semester">8th Semester</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                Polytechnic Institute
              </label>
              <div className="relative">
                <Building size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                <input
                  type="text"
                  placeholder="e.g. Dhaka Polytechnic Institute"
                  value={polytechnic}
                  onChange={(e) => setPolytechnic(e.target.value)}
                  className="input-minimal w-full pl-8 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-minimal w-full pl-8"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                Create Password
              </label>
              <div className="relative">
                <Lock size={13} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-minimal w-full pl-8"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-2.5 text-xs font-semibold cursor-pointer mt-2"
            >
              <span>Create Free Account</span>
              <ArrowRight size={13} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
