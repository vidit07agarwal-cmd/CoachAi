import { useMemo, useState } from 'react';
import {
  ScoreTrendChart,
  ImprovementCard,
  MilestonesList,
  RANGE_OPTIONS,
  buildScoreTrend,
  computeImprovement,
  computeMilestones,
} from '../../components/Progress';
import useSessions from '../../hooks/useSessions';
import styles from './Progress.module.css';

export default function Progress() {
  const { sessions } = useSessions();
  const [range, setRange] = useState('last10');

  const trend = useMemo(() => buildScoreTrend(sessions, range), [sessions, range]);
  const improvement = useMemo(() => computeImprovement(trend), [trend]);
  const milestones = useMemo(() => computeMilestones(sessions), [sessions]);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Progress Trajectory</h1>
          <p className={styles.subtitle}>Visualize your improvement over time.</p>
        </div>

        <select
          className={styles.rangeSelect}
          value={range}
          onChange={(e) => setRange(e.target.value)}
          aria-label="Select session range"
        >
          {Object.entries(RANGE_OPTIONS).map(([key, opt]) => (
            <option key={key} value={key}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.layout}>
        <ScoreTrendChart data={trend} />

        <div className={styles.sidebar}>
          <ImprovementCard points={improvement} />
          <MilestonesList milestones={milestones} />
        </div>
      </div>
    </div>
  );
}
