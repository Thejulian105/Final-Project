import { useState } from 'react';
import { users, scores } from '../data/mockData';

export default function TeacherDashboard() {
  const [studentId, setStudentId] = useState('');
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState('');
  const [message, setMessage] = useState('');

  const students = users.filter(u => u.role === 'student');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentId || !subject || !score) return;

    scores.push({
      studentId,
      subject,
      score: Number(score),
      date: new Date().toISOString().split('T')[0],
    });

    setMessage('Score added successfully!');
    setSubject('');
    setScore('');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Teacher Portal</h1>
      <p className="text-slate-400 mb-8">Add Student Scores</p>

      <div className="bg-primary rounded-xl shadow-xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Select Student</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              required
            >
              <option value="">Choose a student</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="e.g. Physics, Literature"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Score (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-amber-600 text-black font-bold py-4 rounded-lg transition text-lg"
          >
            Submit Score
          </button>

          {message && (
            <p className="text-green-400 text-center font-semibold text-lg">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
}