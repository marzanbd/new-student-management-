import { Link, useLocation } from 'react-router-dom';
import { Home, CalendarClock, BookOpen, User, Settings } from 'lucide-react';
import { useRoutine } from '../context/RoutineContext';

export default function Navigation() {
  const location = useLocation();
  const { theme, setTheme } = useRoutine();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Home size={20} /> },
    { path: '/routine', label: 'Routine', icon: <CalendarClock size={20} /> },
    { path: '/subjects', label: 'Subjects', icon: <BookOpen size={20} /> },
    { path: '/profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="bottom-nav">
      {navItems.map(item => (
        <Link 
          key={item.path} 
          to={item.path} 
          className={
av-item }
        >
          {item.icon}
          <span className="nav-label">{item.label}</span>
        </Link>
      ))}
      <button className="nav-item" onClick={toggleTheme}>
        <Settings size={20} />
        <span className="nav-label">Theme</span>
      </button>
    </nav>
  );
}
