import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.gridItem}>
            <h3 className={styles.title}>HealthTrack Pro</h3>
            <p className={styles.description}>
              Your personal health companion for tracking vaccination and medical records with ease and security.
            </p>
          </div>
          <div className={styles.gridItem}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><Link to="/" className={styles.link}>Home</Link></li>
              <li><Link to="/dashboard" className={styles.link}>Dashboard</Link></li>
              <li><Link to="/vaccinations" className={styles.link}>Vaccinations</Link></li>
              <li><Link to="/notifications" className={styles.link}>Notifications</Link></li>
            </ul>
          </div>

          <div className={styles.gridItem}>
            <h4 className={styles.sectionTitle}>Contact Us</h4>
            <address className={styles.contactInfo}>
              <p>Email: support@healthtrackpro.com</p>
              <p>Phone: (123) 456-7890</p>
              
            </address>
          </div>
        </div>
        <div className={styles.copyright}>
          &copy; {currentYear} HealthTrack Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
