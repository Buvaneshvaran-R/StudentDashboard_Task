export interface CourseCardProps {
  title: string;
  instructor: string;
  progress: number;
  status: string;
}

/**
 * Reusable card displaying a single course's title, instructor,
 * completion status badge, and visual progress bar.
 */
function CourseCard({ title, instructor, progress, status }: CourseCardProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));
  const statusClass =
    status.toLowerCase().replace(/\s+/g, '-') || 'in-progress';

  return (
    <article className="course-card">
      <div className="course-card-header">
        <span className={`course-status course-status--${statusClass}`}>
          {status}
        </span>
        <span className="course-percentage">{clampedProgress}%</span>
      </div>

      <h3 className="course-title">{title}</h3>
      <p className="course-instructor">Instructor: {instructor}</p>

      <div className="course-progress-section">
        <div className="progress-label-row">
          <span className="progress-label">Course Progress</span>
          <span className="progress-value">{clampedProgress}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${title} progress`}
        >
          <div
            className="progress-fill"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
