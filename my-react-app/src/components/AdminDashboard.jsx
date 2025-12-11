import { users, scores } from '../data/mockData';

export default function AdminDashboard() {
  const recentScores = scores.slice(-6).reverse();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-accent">Admin Dashboard</h1>
      <p className="text-slate-400 mb-10">System Overview</p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-primary rounded-xl p-6 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-accent">All Students</h2>
          <div className="space-y-4">
            {users.filter(u => u.role === 'student').map(student => (
              <div key={student.id} className="bg-secondary p-5 rounded-lg">
                <p className="font-semibold text-lg">{student.name}</p>
                <p className="text-sm text-slate-400">{student.email}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary rounded-xl p-6 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-accent">Recent Scores</h2>
          <div className="space-y-4">
            {recentScores.map((sc, i) => {
              const student = users.find(u => u.id === sc.studentId);
              return (
                <div key={i} className="bg-secondary p-5 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-medium">{student?.name || 'Unknown'}</p>
                    <p className="text-lg">{sc.subject}</p>
                    <p className="text-xs text-slate-400">{sc.date}</p>
                  </div>
                  <span className="text-3xl font-bold text-accent">{sc.score}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}