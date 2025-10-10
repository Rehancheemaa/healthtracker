import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './ChildDetailsPage.module.css';

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  medicalConditions: string;
  allergies: string;
  address: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
}

const ChildDetailsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [children, setChildren] = useState<Child[]>([]);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);

  useEffect(() => {
    const savedChildren = JSON.parse(localStorage.getItem('children') || '[]');
    setChildren(savedChildren);
    
    // If coming from AddChildPage with new child data
    if (location.state?.childData) {
      setSelectedChild(location.state.childData);
    } else if (savedChildren.length > 0) {
      setSelectedChild(savedChildren[0]);
    }
  }, [location.state]);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (children.length === 0) {
    return (
      <div className={styles.pageWrapper}>
        <div className={styles.pageContainer}>
          <div className={styles.errorMessage}>
            No children found. Please add a child first.
          </div>
          <button 
            className={styles.primaryButton} 
            onClick={() => navigate('/add-child')}
            style={{ marginTop: '20px' }}
          >
            Add Your First Child
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}>Children's Profiles</h1>
          <p className={styles.subtitle}>
            {selectedChild ? `Viewing ${selectedChild.firstName}'s profile` : 'Select a child to view details'}
          </p>
        </div>

        <div className={styles.childrenList}>
          {children.map((child) => (
            <div 
              key={child.id}
              className={`${styles.childCard} ${selectedChild?.id === child.id ? styles.selected : ''}`}
              onClick={() => setSelectedChild(child)}
            >
              <div className={styles.childAvatar}>
                {child.firstName.charAt(0).toUpperCase()}
                {child.lastName.charAt(0).toUpperCase()}
              </div>
              <div className={styles.childInfo}>
                <h3>{child.firstName} {child.lastName}</h3>
                <p>DOB: {formatDate(child.dateOfBirth)}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedChild && (
          <div className={styles.card}>
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Personal Information</h2>
              <div className={styles.detailsGrid}>
                <div><strong>Full Name:</strong> {selectedChild.firstName} {selectedChild.lastName}</div>
                <div><strong>Date of Birth:</strong> {formatDate(selectedChild.dateOfBirth)}</div>
                <div><strong>Gender:</strong> {selectedChild.gender}</div>
                <div><strong>Blood Type:</strong> {selectedChild.bloodType || 'N/A'}</div>
              </div>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Medical Information</h2>
              <p><strong>Conditions:</strong> {selectedChild.medicalConditions || 'None'}</p>
              <p><strong>Allergies:</strong> {selectedChild.allergies || 'None'}</p>
            </div>

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Emergency Contact</h2>
              <p><strong>Contact Name:</strong> {selectedChild.emergencyContactName || 'N/A'}</p>
              <p><strong>Phone:</strong> {selectedChild.emergencyContactNumber || 'N/A'}</p>
            </div>
          </div>
        )}

        <div className={styles.buttonGroup}>
          <button className={styles.secondaryButton} onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
          <button className={styles.primaryButton} onClick={() => navigate('/add-child')}>
            Add Another Child
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChildDetailsPage;
