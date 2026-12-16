import { useState } from 'react';
import Navbar from './components/Navbar';
import WelcomeCard from './components/WelcomeCard';
import StatsCard from './components/StatsCard';
import CourseCard from './components/CourseCard';
import './App.css';

interface StatItem {
  id: string;
  title: string;
  value: number;
  icon: string;
}

interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  status: string;
}

const NAV_LINKS = ['Home', 'Courses', 'Projects', 'Profile'];

const STUDENT_STATS: StatItem[] = [
  {
    id: 'total-courses',
    title: 'Total Courses',
    value: 5,
    icon: '📚',
  },
  {
    id: 'completed-tasks',
    title: 'Completed Tasks',
    value: 12,
    icon: '✅',
  },
  {
    id: 'learning-hours',
    title: 'Learning Hours',
    value: 48,
    icon: '⏱️',
  },
];

const ENROLLED_COURSES: CourseItem[] = [
  {
    id: 'react-dev',
    title: 'React.js Development',
    instructor: 'Sarah Jenkins',
    progress: 75,
    status: 'In Progress',
  },
  {
    id: 'python-prog',
    title: 'Python Programming',
    instructor: 'David Chen',
    progress: 60,
    status: 'In Progress',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    instructor: 'Elena Martinez',
    progress: 90,
    status: 'Almost Done',
  },
];

function App() {
  const [activeLink, setActiveLink] = useState('Home');

  return (
    <div className="app">
      <Navbar
        appName="StudentHub"
        links={NAV_LINKS}
        activeLink={activeLink}
        onSelectLink={setActiveLink}
      />

      <main className="dashboard-main">
        <div className="dashboard-container">
          <WelcomeCard
            name="Buvaneshvaran"
            description="Track your ongoing courses, monitor learning milestones, and stay on top of your weekly goals."
          />

          <section className="dashboard-section" aria-labelledby="stats-heading">
            <div className="section-header">
              <h2 id="stats-heading" className="section-title">
                Learning Overview
              </h2>
              <span className="section-subtitle">Your current progress summary</span>
            </div>

            <div className="stats-grid">
              {STUDENT_STATS.map((stat) => (
                <StatsCard
                  key={stat.id}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                />
              ))}
            </div>
          </section>

          <section className="dashboard-section" aria-labelledby="courses-heading">
            <div className="section-header">
              <h2 id="courses-heading" className="section-title">
                Enrolled Courses
              </h2>
              <span className="section-subtitle">
                {ENROLLED_COURSES.length} active courses
              </span>
            </div>

            <div className="courses-grid">
              {ENROLLED_COURSES.map((course) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  instructor={course.instructor}
                  progress={course.progress}
                  status={course.status}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
