import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuActivity, LuTarget, LuTrophy, LuClock, LuPlus } from 'react-icons/lu';
import Button from '../../components/Buttons/Button';
import {
  StatCard,
  ScoreTelemetryChart,
  CategoryPerformanceChart,
  RecentSessionsTable,
  scoreTrend,
  categoryPerformance,
  recentSessions,
  getDashboardStats,
} from '../../components/Dashboard';
import useLocalStorage from '../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../utils/storage';
import { ROUTES } from '../../utils/routes';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const [profile] = useLocalStorage(STORAGE_KEYS.PROFILE, null);
  const displayName = profile?.displayName || 'Challenger';
  const stats = getDashboardStats();

  const recentTop5 = recentSessions
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.pageHeader}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h1 className={styles.title}>Welcome back, {displayName}.</h1>
          <p className={styles.subtitle}>Here is your performance telemetry.</p>
        </div>
        <Button as={Link} to={ROUTES.PRACTICE} variant="primary" size="md" icon={LuPlus}>
          New Session
        </Button>
      </motion.div>

      <div className={styles.statsGrid}>
        <StatCard label="Total Sessions" value={stats.totalSessions} icon={LuActivity} index={0} />
        <StatCard label="Avg Score" value={stats.avgScore} icon={LuTarget} index={1} />
        <StatCard
          label="Best Score"
          value={stats.bestScore}
          icon={LuTrophy}
          badge="+10 recent"
          highlight
          index={2}
        />
        <StatCard
          label="Practice Time"
          value={stats.practiceMinutes}
          suffix="m"
          icon={LuClock}
          index={3}
        />
      </div>

      <div className={styles.chartsGrid}>
        <ScoreTelemetryChart data={scoreTrend} />
        <CategoryPerformanceChart data={categoryPerformance} />
      </div>

      <RecentSessionsTable sessions={recentTop5} />
    </div>
  );
}
