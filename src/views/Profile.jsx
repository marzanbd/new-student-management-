import { useRoutine } from '../context/RoutineContext';
import { User, Mail, LogOut, Settings, Bell, Shield } from 'lucide-react';

export default function Profile() {
  const { user, setUser, theme, setTheme } = useRoutine();

  const handleLogin = (method) => {
    alert(`Simulating ${method} login... (Firebase will be integrated here)`);
    setUser({ name: 'Student', email: 'student@example.com', avatar: 'https://ui-avatars.com/api/?name=Student&background=random' });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="view-container fade-in">
      <div className="header-flex">
        <h2>Account Profile</h2>
      </div>

      {!user ? (
        <div className="glass-card auth-container">
          <div className="auth-icon"><Shield size={48} /></div>
          <h3>Login or Signup</h3>
          <p className="text-muted">Sync your routine & subjects across devices using Firebase.</p>
          <div className="auth-buttons">
            <button className="btn btn-primary btn-block" onClick={() => handleLogin('Google')}>
              Continue with Google
            </button>
            <button className="btn btn-outline btn-block" onClick={() => handleLogin('Email')}>
              Continue with Email
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="glass-card profile-card">
            <img src={user.avatar} alt="Avatar" className="profile-avatar" />
            <div className="profile-info">
              <h3>{user.name}</h3>
              <p className="text-muted">{user.email}</p>
            </div>
            <button className="icon-btn text-danger ml-auto" onClick={handleLogout} title="Logout">
              <LogOut size={20} />
            </button>
          </div>

          <h3 className="section-title mt-2">Settings</h3>
          <div className="glass-card settings-list">
            <div className="setting-item">
              <div className="setting-info">
                <Settings size={20} />
                <span>Dark Mode</span>
              </div>
              <label className="switch">
                <input type="checkbox" checked={theme === 'dark'} onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="setting-item">
              <div className="setting-info">
                <Bell size={20} />
                <span>Notifications</span>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
