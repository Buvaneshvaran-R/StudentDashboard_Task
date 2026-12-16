export interface StatsCardProps {
  title: string;
  value: number | string;
  icon: string;
}

/**
 * Reusable metric card displaying a statistic title, value, and icon.
 */
function StatsCard({ title, value, icon }: StatsCardProps) {
  return (
    <article className="stats-card">
      <div className="stats-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="stats-info">
        <p className="stats-title">{title}</p>
        <p className="stats-value">{value}</p>
      </div>
    </article>
  );
}

export default StatsCard;
