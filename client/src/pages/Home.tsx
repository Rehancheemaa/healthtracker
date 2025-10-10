import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Home.module.css';

const Home: React.FC = () => {
  return (
    <div className={styles.homeContainer}>
      {/* Page Title */}
      {/* <div className={styles.staticHeader}>
        <h1 className={styles.pageTitle}>HealthGuard | Smart Vaccination Tracker</h1>
        <p className={styles.pageDescription}>Track vaccination schedules for children and pets with ease.</p>
      </div> */}


      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Welcome to <span>HealthGuard</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Your personal <strong>Vaccination Tracker</strong> for both <strong>children</strong> and <strong>pets</strong>.
            HealthGuard helps you stay on top of immunization schedules, track vaccine doses, and receive timely alerts —
            ensuring your loved ones are always safe, protected, and healthy.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/dashboard" className={styles.secondaryButton}>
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
              src="https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg"
              alt="Smart Vaccine Tracking"
            />
            <h3>Smart Vaccine Tracking</h3>
            <p>
              Store and manage complete vaccination records for children and pets with ease.
              HealthGuard keeps your data organized, accessible, and securely stored in the cloud.
            </p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg"
              alt="Automated Reminders"
            />
            <h3>Automated Reminders</h3>
            <p>
              Receive real-time alerts before upcoming vaccine appointments. 
              HealthGuard calculates due dates and notifies you in advance to avoid missed doses.
            </p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/8376233/pexels-photo-8376233.jpeg"
              alt="Health Reports & Insights"
            />
            <h3>Health Reports & Insights</h3>
            <p>
              Generate detailed vaccination history, monitor health progress,
              and download medical summaries — perfect for parents and veterinarians.
            </p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/8460155/pexels-photo-8460155.jpeg"
              alt="Family & Pet Profiles"
            />
            <h3>Family & Pet Profiles</h3>
            <p>
              Manage multiple profiles under one account. Whether you have children, pets, or both — 
              track everyone’s health status in a single, simple dashboard.
            </p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg"
              alt="Data Security & Privacy"
            />
            <h3>Data Security & Privacy</h3>
            <p>
              Your health data is protected with advanced encryption and secure cloud storage, 
              ensuring privacy and safety for your family’s sensitive information.
            </p>
          </div>

          <div className={styles.featureCard}>
            <img
              src="https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg"
              alt="Access Anywhere"
            />
            <h3>24/7 Access Anywhere</h3>
            <p>
              Access your vaccination data anytime, anywhere — from your smartphone, tablet, or computer.
              HealthGuard is always available when you need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefitsSection}>
        <h2 className={styles.sectionTitle}>Benefits of Using HealthGuard</h2>
        <ul className={styles.benefitsList}>
          <li>✅ Never forget important vaccine dates with automated scheduling and alerts.</li>
          <li>✅ Digitally store vaccination certificates and medical documents for easy access.</li>
          <li>✅ Simplify family and pet healthcare management from a single, user-friendly platform.</li>
          <li>✅ Reduce the risk of vaccine-preventable diseases through timely vaccination reminders.</li>
          <li>✅ Access your health data anywhere — available on mobile, tablet, or desktop devices.</li>
        </ul>
      </section>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <h2>About HealthGuard</h2>
          <p>
            <strong>HealthGuard</strong> is an intelligent vaccination management system designed to simplify healthcare tracking 
            for families and pet owners. It empowers users to manage, monitor, and record immunizations digitally — replacing 
            manual vaccine cards and paper-based schedules.
          </p>
          <p>
            Our mission is to make healthcare management smarter and more accessible by providing digital tools that help
            parents and pet owners stay informed and organized. From vaccine reminders to downloadable health reports,
            HealthGuard ensures that every child and pet receives the right protection at the right time.
          </p>
        </div>

        <div className={styles.aboutImage}>
          <img
            src="https://images.pexels.com/photos/8460126/pexels-photo-8460126.jpeg"
            alt="About HealthGuard"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
