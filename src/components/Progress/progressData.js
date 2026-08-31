import { formatDateShort } from '../../utils/formatters';

const RANGE_OPTIONS = {
  last10: { label: 'Last 10 sessions', count: 10 },
  last20: { label: 'Last 20 sessions', count: 20 },
  all: { label: 'All time', count: Infinity },
};

export { RANGE_OPTIONS };

/**
 * buildScoreTrend
 * Sorts sessions oldest→newest and slices to the requested range so the
 * chart always reads left-to-right chronologically.
 */
export function buildScoreTrend(sessions, rangeKey = 'last10') {
  const count = RANGE_OPTIONS[rangeKey]?.count ?? 10;
  const sorted = [...sessions].sort((a, b) => new Date(a.date) - new Date(b.date));
  const sliced = count === Infinity ? sorted : sorted.slice(-count);

  return sliced.map((s) => ({
    date: formatDateShort(s.date).slice(0, 5),
    score: s.score,
  }));
}

/**
 * computeImprovement
 * Compares the average of the first half vs second half of the trend
 * to derive a simple "points gained" figure.
 */
export function computeImprovement(trend) {
  if (trend.length < 2) return 0;
  const midpoint = Math.floor(trend.length / 2);
  const firstHalf = trend.slice(0, midpoint);
  const secondHalf = trend.slice(midpoint);

  const avg = (arr) => arr.reduce((sum, item) => sum + item.score, 0) / arr.length;
  return Math.round(avg(secondHalf) - avg(firstHalf));
}

/**
 * computeMilestones
 * Derives milestone status from the full session list (real + sample).
 */
export function computeMilestones(sessions) {
  const realSessions = sessions.filter((s) => s.isReal);
  const totalCompleted = sessions.length;
  const hasFirst80 = sessions.some((s) => s.score >= 80);
  const hasZeroFillers = realSessions.some((s) => s.fillerCount === 0);

  return [
    {
      id: 'first-80',
      label: 'First 80+ Score',
      status: hasFirst80 ? 'achieved' : 'locked',
    },
    {
      id: 'ten-sessions',
      label: '10 Sessions Completed',
      status: totalCompleted >= 10 ? 'achieved' : 'in_progress',
      progress: `${Math.min(totalCompleted, 10)}/10`,
    },
    {
      id: 'zero-fillers',
      label: '0 Filler Words',
      status: hasZeroFillers ? 'achieved' : 'locked',
    },
  ];
}
