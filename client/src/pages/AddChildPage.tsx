import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './AddChildPage.module.css';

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

const AddChildPage: React.FC = () => {
  const [formData, setFormData] = useState<Omit<Child, 'id'>>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    bloodType: '',
    medicalConditions: '',
    allergies: '',
    address: '',
    emergencyContactName: '',
    emergencyContactNumber: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const newChild: Child = { id: Date.now().toString(), ...formData };

      // Save to localStorage
      const existingChildren = JSON.parse(localStorage.getItem('children') || '[]');
      existingChildren.push(newChild);
      localStorage.setItem('children', JSON.stringify(existingChildren));

      // Redirect to details page
      navigate('/child-details', { state: { childData: newChild } });
    } catch (err) {
      setError('Failed to add child. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageContainer}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h1 className={styles.formTitle}>Add New Child Profile</h1>
            <p className={styles.formSubtitle}>
              Please provide the details below to create a new record for your child.
            </p>
          </div>

          {error && (
            <div className={styles.errorAlert}>
              <div className={styles.errorIcon}>⚠️</div>
              <p className={styles.errorText}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.formContent}>
            <div className={styles.formGrid}>
              {[
                { id: 'firstName', label: 'First Name', type: 'text', required: true },
                { id: 'lastName', label: 'Last Name', type: 'text', required: true },
                { id: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
              ].map(({ id, label, type, required }) => (
                <div key={id} className={styles.formGroup}>
                  <label htmlFor={id} className={styles.formLabel}>{label}</label>
                  <input
                    id={id}
                    name={id}
                    type={type}
                    required={required}
                    value={(formData as any)[id]}
                    onChange={handleChange}
                    className={styles.formInput}
                    disabled={loading}
                  />
                </div>
              ))}

              <div className={styles.formGroup}>
                <label htmlFor="gender" className={styles.formLabel}>Gender</label>
                <select
                  id="gender"
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  className={styles.formSelect}
                  disabled={loading}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="bloodType" className={styles.formLabel}>Blood Type</label>
                <select
                  id="bloodType"
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleChange}
                  className={styles.formSelect}
                  disabled={loading}
                >
                  <option value="">Select</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bt => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroupFull}>
                <label htmlFor="address" className={styles.formLabel}>Address</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter home address"
                  value={formData.address}
                  onChange={handleChange}
                  className={styles.formTextarea}
                  disabled={loading}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="emergencyContactName" className={styles.formLabel}>Emergency Contact Name</label>
                <input
                  id="emergencyContactName"
                  name="emergencyContactName"
                  type="text"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  className={styles.formInput}
                  disabled={loading}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="emergencyContactNumber" className={styles.formLabel}>Emergency Contact Number</label>
                <input
                  id="emergencyContactNumber"
                  name="emergencyContactNumber"
                  type="tel"
                  value={formData.emergencyContactNumber}
                  onChange={handleChange}
                  className={styles.formInput}
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.formActions}>
              <button
                type="submit"
                disabled={loading}
                className={styles.submitButton}
              >
                {loading ? 'Saving...' : 'Save Child Record'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddChildPage;
