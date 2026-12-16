export interface WelcomeCardProps {
  name: string;
  description: string;
}

/**
 * Personalized welcome banner displaying the student's name
 * and a short overview message.
 */
function WelcomeCard({ name, description }: WelcomeCardProps) {
  return (
    <section className="welcome-card" aria-label="Welcome message">
      <div className="welcome-content">
        <span className="welcome-badge">Student Portal</span>
        <h1 className="welcome-title">
          Welcome back, <span className="welcome-name">{name}</span>!
        </h1>
        <p className="welcome-description">{description}</p>
      </div>
    </section>
  );
}

export default WelcomeCard;
