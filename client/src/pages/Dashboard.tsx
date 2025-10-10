import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.headerSection}>
        <h2 className={styles.dashboardHeading}>Welcome to Your Dashboard</h2>
        <p className={styles.welcomeText}>
          Hello, <strong>{currentUser?.displayName || 'User'}</strong> 👋  
          Manage your records, schedules, and reports below.
        </p>
        {/* <button onClick={logout} className={styles.logoutBtn}>
          Logout
        </button> */}
      </div>

      <div className={styles.gridContainer}>
        {/* Add Child */}
        <Link to="/add-child" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconBlue}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M12 4.354a4 4 0 110 5.292M13 7a4 4 0 11-8 0 4 4 0 018 0zM15 21H3v-1a6 6 0 0112 0v1z" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Add Child</h4>
            <p className={styles.cardDescriptionText}>Create a new profile</p>
          </div>
        </Link>

        {/* Add Pet */}
        <Link to="/add-pet" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconPurple}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2v3M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Add Pet</h4>
            <p className={styles.cardDescriptionText}>Register your pet</p>
          </div>
        </Link>

        {/* Vaccinations */}
        <Link to="/vaccinations" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconTeal}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Vaccinations</h4>
            <p className={styles.cardDescriptionText}>View health schedule</p>
          </div>
        </Link>

        {/* Health Records */}
        <Link to="/records" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconGreen}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Health Records</h4>
            <p className={styles.cardDescriptionText}>Track all medical data</p>
          </div>
        </Link>

        {/* Reminders */}
        <Link to="/reminders" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconOrange}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Reminders</h4>
            <p className={styles.cardDescriptionText}>Set notifications</p>
          </div>
        </Link>

        {/* Reports */}
        <Link to="/reports" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconPink}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M9 17v-6h6v6m-9 4h12" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Reports</h4>
            <p className={styles.cardDescriptionText}>View analytics</p>
          </div>
        </Link>
                {/* pet-details */}
         <Link to="/pet-details" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconPink}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Pet Details</h4>
            <p className={styles.cardDescriptionText}>View analytics</p>
          </div>
        </Link>
                {/* child-details */}
         <Link to="/child-details" className={styles.dashboardCard}>
          <div className={styles.cardContent}>
            <div className={`${styles.cardIcon} ${styles.iconPink}`}>
              <svg className={styles.cardIconSvg} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h4 className={styles.cardTitle}>Child Details</h4>
            <p className={styles.cardDescriptionText}>View analytics</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
