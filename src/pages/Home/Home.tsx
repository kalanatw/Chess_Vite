import { Link } from 'react-router-dom';
import styles from './Home.module.scss';

const Home = () => {
  return (
    <div className={styles.home}>
      <div className={styles.heroSection}>
        {/* Chess Icon */}
        <div className={styles.icon}>♟️</div>

        {/* Main Heading */}
        <h1 className={styles.heading}>
          Welcome to <span className={styles.highlight}>ChessMaster</span>
        </h1>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Master the art of chess with our interactive platform.
        </p>
        <p className={styles.tagline}>Better. Faster. Stronger.</p>

        {/* Call to Action Buttons */}
        <div className={styles.ctaButtons}>
          <Link to="/play" className="btn-primary">
            Start Playing
          </Link>
          <Link to="/lessons" className="btn-accent">
            Learn Chess
          </Link>
        </div>

        {/* Features Grid */}
        <div className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎯</div>
            <h3>Interactive Board</h3>
            <p>
              Play chess with a fully interactive board featuring drag-and-drop pieces and legal move validation.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📱</div>
            <h3>Mobile Friendly</h3>
            <p>
              Enjoy seamless gameplay on any device - desktop, tablet, or mobile phone.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚀</div>
            <h3>Modern & Fast</h3>
            <p>
              Built with the latest web technologies for lightning-fast performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
