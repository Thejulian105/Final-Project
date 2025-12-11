import { scores } from '../data/mockData';

export default function StudentDashboard({ user }) {
  const studentScores = scores.filter(s => s.studentId === user.id);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}</h1>
      <p className="text-slate-400 mb-8">Your Academic Scores</p>

      <div className="bg-primary rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-accent mb-6">My Scores</h2>

        {studentScores.length === 0 ? (
          <p className="text-slate-400 text-center py-10">No scores recorded yet.</p>
        ) : (
          <div className="grid gap-6">
            {studentScores.map((score, i) => (
              <div key={i} className="bg-secondary p-6 rounded-lg flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-medium">{score.subject}</h3>
                  <p className="text-sm text-slate-400">Recorded: {score.date}</p>
                </div>
                <div className={`text-4xl font-bold ${
                  score.score >= 90 ? 'text-green-400' :
                  score.score >= 70 ? 'text-amber-400' : 'text-red-400'
                }`}>
                  {score.score}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}