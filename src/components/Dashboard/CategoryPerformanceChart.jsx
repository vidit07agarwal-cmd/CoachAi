import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { getCategoryKey } from '../../utils/categories';
import styles from './CategoryPerformanceChart.module.css';

const barColorByCategory = {
  behavioral: '#7c3aed',
  hr: '#4f46e5',
  situational: '#0891b2',
  technical: '#059669',
};

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>{item.category}</p>
      <p className={styles.tooltipValue}>Avg score: {item.score}</p>
    </div>
  );
}

export default function CategoryPerformanceChart({ data }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Category Performance</h3>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 8, right: 24, left: 8, bottom: 0 }}
            barCategoryGap={22}
          >
            <CartesianGrid strokeDasharray="4 6" stroke="var(--color-border)" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tick={{ fontSize: 12, fill: 'var(--color-text-tertiary)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="category"
              tick={{ fontSize: 13, fill: 'var(--color-text-primary)', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-alt)' }} />
            <Bar dataKey="score" radius={[6, 6, 6, 6]} maxBarSize={28} animationDuration={900}>
              {data.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={barColorByCategory[getCategoryKey(entry.category)]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
