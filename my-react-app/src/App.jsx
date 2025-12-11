import { useState } from 'react';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Navbar */}
      <nav className="bg-primary border-b border-slate-700 px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-accent">ScorePortal</h1>
        <div className="flex items-center gap-6">
          <span className="text-slate-300">Logged in as <strong>{user.name}</strong> ({user.role})</span>
          <button
            onClick={() => setUser(null)}
            className="bg-slate-700 hover:bg-slate-600 px-6 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Role-based Dashboard */}
      {user.role === 'student' && <StudentDashboard user={user} />}
      {user.role === 'teacher' && <TeacherDashboard />}
      {user.role === 'admin' && <AdminDashboard />}
    </div>
  );
}

export default App;