import React from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutPage.module.css';

const AboutPage: React.FC = () => {

  const features = [
    {
      name: 'Vaccination Tracking',
      description: 'Never miss an important vaccination with our comprehensive tracking system for children and pets.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#2563eb' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      name: 'Health Records',
      description: 'Keep all your health and vaccination records in one secure, easily accessible place.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#059669' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      name: 'Appointment Reminders',
      description: 'Get timely reminders for upcoming medical appointments and health check-ups.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#d97706' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'Secure & Private',
      description: 'Your data is encrypted and protected with advanced security standards.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#7c3aed' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>About Health Tracker</h1>
          <p className={styles.heroSubtitle}>
            Empowering you to take control of your family’s health with smart vaccination tracking and secure record management.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionSubtitle}>Our Story</h2>
          <h3 className={styles.sectionTitle}>How Health Tracker Began</h3>
          <p className={styles.sectionDescription}>
            Health Tracker was founded with a simple idea — to help families and pet owners easily keep track of vaccinations and medical histories. 
            Many people struggle to manage vaccination schedules, often missing critical doses. Our goal is to simplify that process by offering a 
            user-friendly, secure, and accessible platform for everyone.
          </p>
        </div>
      </div>

      {/* Our Mission */}
      <div className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionSubtitle}>Our Mission</h2>
          <h3 className={styles.sectionTitle}>Better Health Management for Everyone</h3>
          <p className={styles.sectionDescription}>
            We believe that good health starts with organization. Our mission is to make health tracking intuitive and stress-free 
            for both parents and pet owners. With Health Tracker, you can access all essential information anytime, anywhere.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionSubtitle}>Features</h2>
          <h3 className={styles.sectionTitle}>Everything You Need in One Place</h3>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                {feature.icon}
                <h4 className={styles.featureName}>{feature.name}</h4>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionSubtitle}>Why Choose Health Tracker?</h2>
          <ul className={styles.bulletList}>
            <li>✔️ Easy-to-use interface for all age groups</li>
            <li>✔️ Separate management for both child and pet profiles</li>
            <li>✔️ Real-time reminders and notifications</li>
            <li>✔️ Cloud-based data storage with top security</li>
            <li>✔️ Accessible from any device, anytime</li>
          </ul>
        </div>
      </div>

      {/* Contact & Support */}
      <div className={styles.section}>
        <div className={styles.sectionContent} style={{ textAlign: 'center' }}>
          <h2 className={styles.sectionSubtitle}>Need Help?</h2>
          <p className={styles.sectionDescription}>
            Have questions or feedback? Our support team is always here to help you make the most of Health Tracker.
          </p>
          <Link to="/contact" className={styles.contactButton}>
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
