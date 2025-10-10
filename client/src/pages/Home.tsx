import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home: React.FC = () => {
  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Welcome to <span>HealthGuard</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Track and manage vaccinations for your <strong>children</strong> and <strong>pets</strong> easily.
            Stay protected, stay informed, stay healthy.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/login" className={styles.primaryButton}>
              Login
            </Link>
            <Link to="/register" className={styles.secondaryButton}>
              Get Started
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img
            src="https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg"
            alt="HealthGuard Hero"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <h2 className={styles.sectionTitle}>Why Choose HealthGuard?</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/8460152/pexels-photo-8460152.jpeg"
              alt="Vaccine Tracking"
            />
            <h3>Vaccine Tracking</h3>
            <p>Monitor vaccination schedules for children and pets effortlessly.</p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/3825521/pexels-photo-3825521.jpeg"
              alt="Reminders"
            />
            <h3>Smart Reminders</h3>
            <p>Never miss a vaccine with automatic reminders and alerts.</p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/3825523/pexels-photo-3825523.jpeg"
              alt="Health Reports"
            />
            <h3>Health Reports</h3>
            <p>View complete vaccination history and health analytics anytime.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <h2>About HealthGuard</h2>
          <p>
            HealthGuard is a digital vaccination companion that helps parents and pet owners
            keep track of health schedules, upcoming vaccines, and medical records — all in one
            convenient platform.
          </p>
          <Link to="/register" className={styles.primaryButton}>
            Join Now
          </Link>
        </div>

        <div className={styles.aboutImage}>
          <img
            src="https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg"
            alt="About HealthGuard"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2025 HealthGuard Vaccine Tracker | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Home;
