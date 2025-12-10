import styles from './Footer.module.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* About Section */}
          <div className={styles.section}>
            <h3>ChessMaster</h3>
            <p>
              Master the art of chess with our interactive platform. Better than the rest.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h3>Quick Links</h3>
            <ul className={styles.linkList}>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/play">Play</a>
              </li>
              <li>
                <a href="/lessons">Lessons</a>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div className={styles.section}>
            <h3>Connect</h3>
            <p>
              Built with React, TypeScript, and chess.js
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>© {currentYear} ChessMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
