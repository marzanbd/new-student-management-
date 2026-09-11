import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { RoutineProvider } from './context/RoutineContext';
import Navigation from './components/Navigation';
import Dashboard from './views/Dashboard';
import RoutineEditor from './views/RoutineEditor';
import SubjectsManager from './views/SubjectsManager';
import Profile from './views/Profile';

export default function App() {
  return (
    <RoutineProvider>
      <Router>
        <div className="app-layout">
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/routine" element={<RoutineEditor />} />
              <Route path="/subjects" element={<SubjectsManager />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Navigation />
        </div>
      </Router>
    </RoutineProvider>
  );
}
