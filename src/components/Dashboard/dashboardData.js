/**
 * Centralized dummy data for practice sessions and score history.
 *
 * This mirrors the shape a real backend would eventually return from
 * something like GET /api/sessions and GET /api/stats — so replacing
 * this file with a real service call later won't require touching
 * any component that consumes it.
 */

export const scoreTrend = [
  { date: '20 May', score: 62 },
  { date: '27 May', score: 65 },
  { date: '10 Jun', score: 68 },
  { date: '17 Jun', score: 71 },
  { date: '24 Jun', score: 70 },
  { date: '1 Jul', score: 74 },
  { date: '8 Jul', score: 77 },
  { date: '15 Jul', score: 79 },
  { date: '22 Jul', score: 83 },
  { date: '27 Jul', score: 86 },
];

export const categoryPerformance = [
  { category: 'Behavioral', score: 82 },
  { category: 'HR', score: 74 },
  { category: 'Situational', score: 79 },
  { category: 'Technical', score: 70 },
];

export const recentSessions = [
  {
    id: 'sess_001',
    date: '2026-05-06',
    question: 'What are your greatest strengths and weaknesses?',
    category: 'HR',
    difficulty: 'Medium',
    score: 58,
    durationSeconds: 145,
  },
  {
    id: 'sess_002',
    date: '2026-05-13',
    question: 'Tell me about yourself and your career so far.',
    category: 'HR',
    difficulty: 'Easy',
    score: 62,
    durationSeconds: 132,
  },
  {
    id: 'sess_003',
    date: '2026-05-20',
    question: 'Tell me about a challenge you faced and how you handled it.',
    category: 'Behavioral',
    difficulty: 'Medium',
    score: 64,
    durationSeconds: 168,
  },
  {
    id: 'sess_004',
    date: '2026-05-27',
    question: 'Explain the difference between REST and GraphQL APIs.',
    category: 'Technical',
    difficulty: 'Medium',
    score: 68,
    durationSeconds: 201,
  },
  {
    id: 'sess_005',
    date: '2026-06-10',
    question: 'Describe a time you worked successfully in a team.',
    category: 'Behavioral',
    difficulty: 'Easy',
    score: 72,
    durationSeconds: 154,
  },
  {
    id: 'sess_006',
    date: '2026-06-17',
    question: 'Describe a situation where you had to meet a tight deadline.',
    category: 'Behavioral',
    difficulty: 'Hard',
    score: 75,
    durationSeconds: 189,
  },
  {
    id: 'sess_007',
    date: '2026-06-24',
    question: 'How would you design a URL shortener?',
    category: 'Technical',
    difficulty: 'Hard',
    score: 70,
    durationSeconds: 245,
  },
  {
    id: 'sess_008',
    date: '2026-07-01',
    question: 'Where do you see yourself in five years?',
    category: 'HR',
    difficulty: 'Easy',
    score: 78,
    durationSeconds: 118,
  },
  {
    id: 'sess_009',
    date: '2026-07-08',
    question: 'A key stakeholder disagrees with your approach — what do you do?',
    category: 'Situational',
    difficulty: 'Medium',
    score: 81,
    durationSeconds: 176,
  },
  {
    id: 'sess_010',
    date: '2026-07-15',
    question: 'Tell me about a time you showed leadership.',
    category: 'Behavioral',
    difficulty: 'Medium',
    score: 84,
    durationSeconds: 163,
  },
  {
    id: 'sess_011',
    date: '2026-07-22',
    question: 'Explain how you would optimize a slow database query.',
    category: 'Technical',
    difficulty: 'Hard',
    score: 88,
    durationSeconds: 212,
  },
  {
    id: 'sess_012',
    date: '2026-07-27',
    question: 'Tell me about a time you failed and what you learned.',
    category: 'Behavioral',
    difficulty: 'Hard',
    score: 92,
    durationSeconds: 198,
  },
];

export function getDashboardStats() {
  const totalSessions = recentSessions.length;
  const avgScore = Math.round(
    recentSessions.reduce((sum, s) => sum + s.score, 0) / totalSessions
  );
  const bestScore = Math.max(...recentSessions.map((s) => s.score));
  const totalSeconds = recentSessions.reduce((sum, s) => sum + s.durationSeconds, 0);
  const practiceMinutes = Math.round(totalSeconds / 60);

  return { totalSessions, avgScore, bestScore, practiceMinutes };
}
