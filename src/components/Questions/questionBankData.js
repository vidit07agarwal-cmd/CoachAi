/**
 * Static question bank. Mirrors what a real GET /api/questions endpoint
 * would return, so this file is the only thing to replace once a backend
 * exists — no component needs to change.
 */
export const questionBank = [
  {
    id: 'q001',
    question: 'Tell me about a challenge you faced and how you handled it.',
    category: 'Behavioral',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q002',
    question: 'Describe a time you worked successfully in a team.',
    category: 'Behavioral',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q003',
    question: 'Tell me about a time you showed leadership.',
    category: 'Behavioral',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q004',
    question: 'Describe a situation where you had to meet a tight deadline.',
    category: 'Behavioral',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q005',
    question: 'Tell me about a time you failed and what you learned.',
    category: 'Behavioral',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q006',
    question: 'Describe a conflict you had with a coworker and how you resolved it.',
    category: 'Behavioral',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q007',
    question: 'What are your greatest strengths and weaknesses?',
    category: 'HR',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q008',
    question: 'Tell me about yourself and your career so far.',
    category: 'HR',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q009',
    question: 'Where do you see yourself in five years?',
    category: 'HR',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q010',
    question: 'Why do you want to work at this company?',
    category: 'HR',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q011',
    question: 'What is your expected salary and why?',
    category: 'HR',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q012',
    question: 'A key stakeholder disagrees with your approach — what do you do?',
    category: 'Situational',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q013',
    question: 'Your project is at risk of missing a deadline — how do you respond?',
    category: 'Situational',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q014',
    question: 'A teammate is not pulling their weight — how do you handle it?',
    category: 'Situational',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q015',
    question: 'You discover a critical bug right before a release — what do you do?',
    category: 'Situational',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q016',
    question: 'A client keeps changing requirements mid-project — how do you manage it?',
    category: 'Situational',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q017',
    question: 'You realize you made a mistake that affected a colleague — what next?',
    category: 'Situational',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q018',
    question: 'Explain the difference between REST and GraphQL APIs.',
    category: 'Technical',
    difficulty: 'Medium',
    bookmarked: false,
  },
  {
    id: 'q019',
    question: 'How would you design a URL shortener?',
    category: 'Technical',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q020',
    question: 'Explain how you would optimize a slow database query.',
    category: 'Technical',
    difficulty: 'Hard',
    bookmarked: false,
  },
  {
    id: 'q021',
    question: 'What is the difference between var, let, and const in JavaScript?',
    category: 'Technical',
    difficulty: 'Easy',
    bookmarked: false,
  },
  {
    id: 'q022',
    question: 'How does React reconciliation work?',
    category: 'Technical',
    difficulty: 'Medium',
    bookmarked: false,
  },
];

export const questionCategories = ['Behavioral', 'HR', 'Situational', 'Technical'];

export function getQuestionsByCategory(category) {
  return questionBank.filter((q) => q.category === category);
}

export function getRandomQuestion(excludeId) {
  const pool = questionBank.filter((q) => q.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}
