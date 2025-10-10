import React from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutPage.module.css';

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'Founder & Lead Developer',
      bio: 'Passionate about health technology and creating solutions that make a difference in people\'s lives.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      name: 'Jane Smith',
      role: 'UI/UX Designer',
      bio: 'Dedicated to creating intuitive and beautiful user experiences that enhance healthcare management.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      name: 'Alex Johnson',
      role: 'Medical Advisor',
      bio: 'Ensuring our health tracking features are accurate, reliable, and beneficial for our users.',
      image: 'https://randomuser.me/api/portraits/men/75.jpg'
    }
  ];

  const features = [
    {
      name: 'Vaccination Tracking',
      description: 'Never miss an important vaccination with our comprehensive tracking system.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#2563eb' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      name: 'Health Records',
      description: 'Keep all your health records in one secure and easily accessible place.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#059669' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      name: 'Appointment Reminders',
      description: 'Get timely reminders for upcoming medical appointments and check-ups.',
      icon: (
        <svg className={styles.featureIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#d97706' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'Secure & Private',
      description: 'Your health data is encrypted and protected with the highest security standards.',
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
            Empowering you to take control of your family's health with our comprehensive tracking and management tools.
          </p>
        </div>
      </div>

      {/* Our Mission */}
      <div className={styles.section}>
        <div className={styles.sectionContent}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionSubtitle}>Our Mission</h2>
            <h3 className={styles.sectionTitle}>
              Better health management for everyone
            </h3>
            <p className={styles.sectionDescription}>
              We believe that everyone deserves access to simple, effective tools to manage their health and the health of their loved ones. Our mission is to make health tracking intuitive, accessible, and powerful.
            </p>
          </div>

          {/* Features */}
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionSubtitle}>Features</h2>
            <h3 className={styles.sectionTitle}>
              Everything you need in one place
            </h3>
          </div>
          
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
              </div>
  );
};

export default AboutPage;